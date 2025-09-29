// Fix: Added type definitions for the application.

// We define the User type locally to avoid a runtime error, as the browser module
// for 'firebase/auth' does not export the TypeScript 'User' type.
export interface User {
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  uid: string;
}

export interface Dog {
  id: number;
  name: string;
  breed: string;
  age: string;
  gender: string;
  imageUrls: string[];
  description: string;
  location: string;
  contact: string;
}

export interface Service {
  id: number;
  name: string;
  type: string;
  location: string;
  phone: string;
  imageUrl: string;
}

export interface LostDog {
  id: number;
  name: string;
  breed: string;
  lastSeen: string;
  contact: string;
  imageUrls: string[];
  status: 'Perdido' | 'Encontrado';
}

export enum View {
  Home = 'Home',
  Adopt = 'Adopt',
  LostAndFound = 'LostAndFound',
  Services = 'Services',
  DiscloseDog = 'DiscloseDog',
  DiscloseLostDog = 'DiscloseLostDog',
  Policy = 'Policy',
}