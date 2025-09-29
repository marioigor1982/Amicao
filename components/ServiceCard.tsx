
import React from 'react';
import { Service } from '../types';
import { MapPinIcon, PhoneIcon } from './Icons';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col">
      <img src={service.imageUrl} alt={service.name} className="w-full h-48 object-cover"/>
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">{service.type}</span>
        <h3 className="text-2xl font-bold text-slate-800 mt-1">{service.name}</h3>
        <div className="mt-4 space-y-2 text-slate-600">
            <div className="flex items-center">
                <MapPinIcon className="w-5 h-5 mr-2 text-slate-400" />
                <span>{service.location}</span>
            </div>
            <div className="flex items-center">
                <PhoneIcon className="w-5 h-5 mr-2 text-slate-400" />
                <span>{service.phone}</span>
            </div>
        </div>
        <div className="mt-auto pt-6">
            <a href={`tel:${service.phone}`} className="w-full block text-center bg-slate-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-slate-800 transition-colors duration-300">
                Ligar Agora
            </a>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
