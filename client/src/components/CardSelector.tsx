import React from 'react';
import CorporateCard from './cards/CorporateCard';
import EventCard from './cards/EventCard';
import EcommerceCard from './cards/EcommerceCard';
import CreativeCard from './cards/CreativeCard';
import HealthcareCard from './cards/HealthcareCard';

interface CardSelectorProps {
  templateId: string;
  data: any;
  template: any;
}

const CardSelector: React.FC<CardSelectorProps> = ({ templateId, data, template }) => {
  switch (templateId) {
    case 'corporate':
      return <CorporateCard data={data} template={template} />;
    case 'events':
      return <EventCard data={data} template={template} />;
    case 'ecommerce':
      return <EcommerceCard data={data} template={template} />;
    case 'creative':
      return <CreativeCard data={data} template={template} />;
    case 'healthcare':
      return <HealthcareCard data={data} template={template} />;
    default:
      return <CorporateCard data={data} template={template} />;
  }
};

export default CardSelector;
