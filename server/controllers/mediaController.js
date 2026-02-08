import crypto from 'crypto';
import cloudinary from '../services/cloudinary.js';
import Media from '../models/Media.js';

const FOLDERS = {
  icon: 'icons',
  image: 'images',
  background: 'backgrounds',
  pdf: 'pdfs',
  video: 'videos',
};

const MEDIA_TYPES = ['icon', 'image', 'background', 'pdf', 'video'];

function fileBufferHash(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

export const uploadMedia = async (req, res) => {
  try {
    const { type, customFolder } = req.body;
    if (!type || !MEDIA_TYPES.includes(type)) {
      return res
        .status(400)
        .json({ error: 'Invalid type. Use icon, image, background, pdf, or video.' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Compute Cloudinary folder (kept per type), but store a global folder label in DB
    const baseFolder = FOLDERS[type];
    const custom = (customFolder || '').trim();
    const cloudinaryFolder = custom ? `${baseFolder}/${custom}` : baseFolder;
    const timestamp = Date.now();
    const originalName = req.file.originalname.replace(/\s+/g, '-').toLowerCase();
    const baseName = originalName.replace(/\.[^.]+$/, '');
    const publicId = `${cloudinaryFolder}/${baseName}-${timestamp}`;

    const hash = fileBufferHash(req.file.buffer);
    const duplicate = await Media.findOne({ hash });
    if (duplicate) {
      try {
        // Verify the resource still exists on Cloudinary (pass resource_type for video)
        await cloudinary.api.resource(duplicate.publicId, duplicate.type === 'video' ? { resource_type: 'video' } : {});
        // If exists, return duplicate
        return res.status(200).json({ duplicate: true, media: duplicate });
      } catch (e) {
        // If not found on Cloudinary, remove stale DB record and proceed to upload
        try { await duplicate.deleteOne(); } catch {}
      }
    }

    // Check if file exists in Cloudinary but not in database (was previously deleted)
    // If so, we'll create a new database entry for it
    let existingCloudinaryResource = null;
    try {
      existingCloudinaryResource = await cloudinary.api.resource(publicId, type === 'video' ? { resource_type: 'video' } : {});
    } catch (e) {
      // File doesn't exist in Cloudinary, proceed with upload
    }

    let result;
    
    if (existingCloudinaryResource) {
      // File already exists in Cloudinary, use existing resource
      result = existingCloudinaryResource;
    } else {
      // Upload new file to Cloudinary
      result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder: cloudinaryFolder,
            public_id: publicId,
            // Use raw for PDFs, video for video, image for the rest
            resource_type: type === 'pdf' ? 'raw' : type === 'video' ? 'video' : 'image',
          },
          (error, result) => {
            if (error) {
              reject(error);
            } else {
              resolve(result);
            }
          }
        );

        // Write the file buffer into the upload stream
        uploadStream.end(req.file.buffer);
      });
    }

    // Save to database (creates new entry even if file existed in Cloudinary)
    const media = await Media.create({
      type,
      name: baseName,
      publicId: result.public_id,
      url: result.secure_url,
      folder: custom, // global folder label, independent of type
      bytes: result.bytes,
      width: result.width,
      height: result.height,
      format: result.format,
      hash,
    });

    return res.json({ success: true, media });
  } catch (err) {
    console.error('Upload error:', err);
    return res.status(500).json({ error: 'Upload error', details: err.message });
  }
};

export const listMedia = async (req, res) => {
  try {
    const { type, q, folder } = req.query;
    const filter = {};
    // If a folder is selected, show all types inside it; otherwise allow type filter
    if (
      !folder &&
      type &&
      MEDIA_TYPES.includes(type)
    ) {
      filter.type = type;
    }
    if (folder) filter.folder = folder; // global folder label
    if (q) filter.name = { $regex: q, $options: 'i' };
    const items = await Media.find(filter).sort({ createdAt: -1 }).limit(200);

    // Get unique global folders (independent of type)
    const folders = await Media.distinct('folder', {});

    return res.json({ success: true, items, folders });
  } catch (err) {
    return res.status(500).json({ error: 'List error', details: err.message });
  }
};

export const deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;
    const media = await Media.findById(id);
    if (!media) return res.status(404).json({ error: 'Not found' });
    
    // Only delete from database, keep the file in Cloudinary
    // This prevents 404 errors for existing cards that use this media
    await media.deleteOne();
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Delete error', details: err.message });
  }
};

export const uploadMultipleMedia = async (req, res) => {
  try {
    const { type, customFolder } = req.body;
    if (!type || !MEDIA_TYPES.includes(type)) {
      return res
        .status(400)
        .json({ error: 'Invalid type. Use icon, image, background, pdf, or video.' });
    }
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    const baseFolder = FOLDERS[type];
    const custom = (customFolder || '').trim();
    const cloudinaryFolder = custom ? `${baseFolder}/${custom}` : baseFolder;

    const results = [];
    const errors = [];

    for (const file of req.files) {
      try {
        const timestamp = Date.now();
        const originalName = file.originalname.replace(/\s+/g, '-').toLowerCase();
        const baseName = originalName.replace(/\.[^.]+$/, '');
        const publicId = `${cloudinaryFolder}/${baseName}-${timestamp}`;

        const hash = fileBufferHash(file.buffer);
        const duplicate = await Media.findOne({ hash });
        
        let result;
        if (duplicate) {
          try {
            await cloudinary.api.resource(duplicate.publicId, duplicate.type === 'video' ? { resource_type: 'video' } : {});
            result = { public_id: duplicate.publicId, secure_url: duplicate.url, bytes: duplicate.bytes, width: duplicate.width, height: duplicate.height, format: duplicate.format };
            results.push({ duplicate: true, media: duplicate });
            continue;
          } catch (e) {
            try { await duplicate.deleteOne(); } catch {}
          }
        }

        let existingCloudinaryResource = null;
        try {
          existingCloudinaryResource = await cloudinary.api.resource(publicId, type === 'video' ? { resource_type: 'video' } : {});
        } catch (e) {}

        if (existingCloudinaryResource) {
          result = existingCloudinaryResource;
        } else {
          result = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
              {
                folder: cloudinaryFolder,
                public_id: publicId,
                resource_type: type === 'pdf' ? 'raw' : type === 'video' ? 'video' : 'image',
              },
              (error, result) => {
                if (error) reject(error);
                else resolve(result);
              }
            );
            uploadStream.end(file.buffer);
          });
        }

        const media = await Media.create({
          type,
          name: baseName,
          publicId: result.public_id,
          url: result.secure_url,
          folder: custom,
          bytes: result.bytes,
          width: result.width,
          height: result.height,
          format: result.format,
          hash,
        });

        results.push({ success: true, media });
      } catch (err) {
        errors.push({ file: file.originalname, error: err.message });
      }
    }

    return res.json({ success: true, results, errors });
  } catch (err) {
    console.error('Mass upload error:', err);
    return res.status(500).json({ error: 'Upload error', details: err.message });
  }
};

export const deleteMultipleMedia = async (req, res) => {
  try {
    const { ids } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ error: 'No IDs provided' });
    }

    const results = await Media.deleteMany({ _id: { $in: ids } });
    return res.json({ success: true, deletedCount: results.deletedCount });
  } catch (err) {
    return res.status(500).json({ error: 'Delete error', details: err.message });
  }
};

export const renameFolder = async (req, res) => {
  try {
    const { oldFolder, newFolder } = req.body || {};

    if (!oldFolder || !newFolder) {
      return res.status(400).json({ error: 'Both oldFolder and newFolder are required' });
    }

    const trimmedOld = String(oldFolder).trim();
    const trimmedNew = String(newFolder).trim();

    if (!trimmedOld || !trimmedNew) {
      return res.status(400).json({ error: 'Folder names cannot be empty' });
    }

    if (trimmedOld === trimmedNew) {
      return res.status(400).json({ error: 'New folder name must be different' });
    }

    const disallowed = ['..'];
    if (disallowed.some(token => trimmedNew.includes(token))) {
      return res.status(400).json({ error: 'Invalid folder name' });
    }

    const result = await Media.updateMany(
      { folder: trimmedOld },
      { folder: trimmedNew }
    );

    return res.json({
      success: true,
      message: 'Folder renamed successfully',
      modifiedCount: result.modifiedCount
    });
  } catch (err) {
    console.error('Rename folder error:', err);
    return res.status(500).json({ error: 'Rename error', details: err.message });
  }
};


