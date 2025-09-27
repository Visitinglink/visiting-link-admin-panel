import React from 'react';
import SimpleCardGenerator from './SimpleCardGenerator';

const CardGenerator = ({ inquiryId, onBack, onCardGenerated }) => {
  return (
    <SimpleCardGenerator
      inquiryId={inquiryId}
      onBack={onBack}
      onCardGenerated={onCardGenerated}
    />
  );
};

export default CardGenerator;
