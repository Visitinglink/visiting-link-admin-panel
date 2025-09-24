import crypto from 'crypto';
import cloudinary from '../services/cloudinary.js';
import Media from '../models/Media.js';

const FOLDERS = {
  icon: 'icons',
  image: 'images',
  background: 'backgrounds'
};

function fileBufferHash(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

export const uploadMedia = async (req, res) => {
  try {
    const { type } = req.body;
    if (!type || !['icon', 'image', 'background'].includes(type)) {
      return res.status(400).json({ error: 'Invalid type. Use icon, image, or background.' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const folder = FOLDERS[type];
    const timestamp = Date.now();
    const originalName = req.file.originalname.replace(/\s+/g, '-').toLowerCase();
    const baseName = originalName.replace(/\.[^.]+$/, '');
    const publicId = `${folder}/${baseName}-${timestamp}`;

    const hash = fileBufferHash(req.file.buffer);
    const duplicate = await Media.findOne({ hash });
    if (duplicate) {
      try {
        // Verify the resource still exists on Cloudinary
        await cloudinary.api.resource(duplicate.publicId);
        // If exists, return duplicate
        return res.status(200).json({ duplicate: true, media: duplicate });
      } catch (e) {
        // If not found on Cloudinary, remove stale DB record and proceed to upload
        try { await duplicate.deleteOne(); } catch {}
      }
    }

    const uploaded = await cloudinary.uploader.upload_stream(
      { folder, public_id: publicId, resource_type: 'image' },
      async (error, result) => {
        if (error) {
          return res.status(500).json({ error: 'Cloudinary upload failed', details: error.message });
        }
        try {
          const media = await Media.create({
            type,
            name: baseName,
            publicId: result.public_id,
            url: result.secure_url,
            folder,
            bytes: result.bytes,
            width: result.width,
            height: result.height,
            format: result.format,
            hash
          });
          return res.json({ success: true, media });
        } catch (dbErr) {
          return res.status(500).json({ error: 'Failed to save media', details: dbErr.message });
        }
      }
    );

    // Write the file buffer into the upload stream
    uploaded.end(req.file.buffer);
  } catch (err) {
    return res.status(500).json({ error: 'Upload error', details: err.message });
  }
};

export const listMedia = async (req, res) => {
  try {
    const { type, q } = req.query;
    const filter = {};
    if (type && ['icon', 'image', 'background'].includes(type)) filter.type = type;
    if (q) filter.name = { $regex: q, $options: 'i' };
    const items = await Media.find(filter).sort({ createdAt: -1 }).limit(200);
    return res.json({ success: true, items });
  } catch (err) {
    return res.status(500).json({ error: 'List error', details: err.message });
  }
};

export const deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;
    const media = await Media.findById(id);
    if (!media) return res.status(404).json({ error: 'Not found' });
    await cloudinary.uploader.destroy(media.publicId);
    await media.deleteOne();
    return res.json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Delete error', details: err.message });
  }
};


