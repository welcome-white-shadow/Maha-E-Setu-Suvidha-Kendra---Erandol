
export type Language = 'en' | 'mr' | 'hi';

export interface TranslationSet {
  nav_home: string;
  nav_about: string;
  nav_services: string;
  nav_contact: string;
  hero_title: string;
  hero_subtitle: string;
  cta_whatsapp: string;
  cta_call: string;
  cta_book: string;
  about_title: string;
  about_owner: string;
  about_desc: string;
  services_title: string;
  location_title: string;
  contact_info: string;
}

export interface ServiceItem {
  id: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  documents: Record<Language, string[]>;
  icon: string;
  imageUrl: string;
}
