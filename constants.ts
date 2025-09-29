
import { Dog, Service, LostDog } from './types';

export const DOGS_FOR_ADOPTION: Dog[] = [
  { id: 1, name: 'Bolinha', breed: 'Vira-lata', age: '2 anos', gender: 'Macho', imageUrls: ['https://picsum.photos/id/237/400/300'], description: 'Bolinha é um cão muito amigável e brincalhão. Adora correr atrás de bolinhas e receber carinho. Se dá bem com crianças e outros animais.', location: 'São Paulo, SP', contact: '(11) 91111-1111' },
  { id: 2, name: 'Luna', breed: 'Golden Retriever', age: '1 ano', gender: 'Fêmea', imageUrls: ['https://picsum.photos/id/1025/400/300'], description: 'Luna é uma cachorrinha doce e obediente. Está aprendendo truques e adora passear no parque. Procura uma família amorosa.', location: 'Rio de Janeiro, RJ', contact: '(21) 92222-2222' },
  { id: 3, name: 'Thor', breed: 'Pastor Alemão', age: '3 anos', gender: 'Macho', imageUrls: ['https://picsum.photos/id/1062/400/300'], description: 'Thor é um cão leal e protetor. Muito inteligente e ativo, precisa de espaço para correr e se exercitar. Ideal para guarda.', location: 'Belo Horizonte, MG', contact: '(31) 93333-3333' },
  { id: 4, name: 'Mel', breed: 'Poodle', age: '5 anos', gender: 'Fêmea', imageUrls: ['https://picsum.photos/id/1074/400/300'], description: 'Mel é uma senhora tranquila e carinhosa. Perfeita para companhia, adora um colo e um bom sofá. Muito dócil com todos.', location: 'Curitiba, PR', contact: '(41) 94444-4444' },
  { id: 5, name: 'Max', breed: 'Bulldog Francês', age: '2 anos', gender: 'Macho', imageUrls: ['https://picsum.photos/id/1084/400/300'], description: 'Max é um cãozinho divertido e cheio de personalidade. Adora brincar e fazer novos amigos. Um companheiro para todas as horas.', location: 'Porto Alegre, RS', contact: '(51) 95555-5555' },
  { id: 6, name: 'Nina', breed: 'Beagle', age: '10 meses', gender: 'Fêmea', imageUrls: ['https://picsum.photos/id/163/400/300'], description: 'Nina é uma filhote curiosa e energética. Adora explorar e farejar tudo ao seu redor. Precisa de paciência e treinamento.', location: 'Salvador, BA', contact: '(71) 96666-6666' },
];

export const SERVICES: Service[] = [
  { id: 1, name: 'Clínica Vet Mais', type: 'Veterinário', location: 'São Paulo, SP', phone: '(11) 98765-4321', imageUrl: 'https://picsum.photos/seed/vet1/400/300' },
  { id: 2, name: 'Canil Cão Feliz', type: 'Canil', location: 'Rio de Janeiro, RJ', phone: '(21) 91234-5678', imageUrl: 'https://picsum.photos/seed/kennel1/400/300' },
  { id: 3, name: 'Golden Palace', type: 'Criador', location: 'Belo Horizonte, MG', phone: '(31) 95555-4444', imageUrl: 'https://picsum.photos/seed/breeder1/400/300' },
  { id: 4, name: 'Pet Shop Amigo Fiel', type: 'Pet Shop', location: 'Curitiba, PR', phone: '(41) 93322-1100', imageUrl: 'https://picsum.photos/seed/petshop1/400/300' },
  { id: 5, name: 'Hospital Veterinário 24h', type: 'Veterinário', location: 'Porto Alegre, RS', phone: '(51) 98888-7777', imageUrl: 'https://picsum.photos/seed/vet2/400/300' },
];

export const LOST_DOGS: LostDog[] = [
    { id: 1, name: 'Fumaça', breed: 'Vira-lata', lastSeen: 'Bairro da Liberdade, SP', contact: '(11) 99999-8888', imageUrls: ['https://picsum.photos/id/58/400/300'], status: 'Perdido' },
    { id: 2, name: 'Princesa', breed: 'Shih Tzu', lastSeen: 'Praia de Copacabana, RJ', contact: '(21) 97777-6666', imageUrls: ['https://picsum.photos/id/433/400/300'], status: 'Perdido' },
    { id: 3, name: 'Cão Encontrado', breed: 'Labrador', lastSeen: 'Parque Ibirapuera, SP', contact: 'Falar com o guarda do parque', imageUrls: ['https://picsum.photos/id/514/400/300'], status: 'Encontrado' },
];
