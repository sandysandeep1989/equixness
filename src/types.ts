export interface MarketCategory {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export interface PlatformModule {
  num: string;
  heading: string;
  description: string;
  tags: string[];
}

export interface ValueItem {
  number: string;
  heading: string;
  copy: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  intent: string;
  context: string;
}
