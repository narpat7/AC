
export enum Page {
  Home = 'home',
  Services = 'services',
  Gallery = 'gallery',
  About = 'about',
  Contact = 'contact'
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: 'Installations' | 'Maintenance' | 'Our Team' | 'Fleet';
  image: string;
  description: string;
}
