
import React from 'react';
import { Dog } from '../types';
import { MapPinIcon } from './Icons';

interface DogCardProps {
  dog: Dog;
  onSelect: (dog: Dog) => void;
}

const DogCard: React.FC<DogCardProps> = ({ dog, onSelect }) => {
  const imageUrl = dog.imageUrls && dog.imageUrls.length > 0 ? dog.imageUrls[0] : 'https://via.placeholder.com/400x300?text=Sem+Foto';

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300 flex flex-col">
      <img src={imageUrl} alt={dog.name} className="w-full h-48 object-cover" />
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-800">{dog.name}</h3>
        <p className="text-slate-600">{dog.breed}</p>
        <div className="flex items-center text-slate-500 mt-2 text-sm">
            <MapPinIcon className="w-4 h-4 mr-1"/>
            <span>{dog.location}</span>
        </div>
        <div className="mt-auto pt-4">
          <button onClick={() => onSelect(dog)} className="w-full bg-orange-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors duration-300">
            Conhecer
          </button>
        </div>
      </div>
    </div>
  );
};

export default DogCard;
