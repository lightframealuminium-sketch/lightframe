export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  placeholderLabel: string;
}

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

export const COMPANY = {
  name: 'Lightframe Aluminium',
  location: 'Shepperton Rd, Graniteside, Harare, Zimbabwe',
  shortLocation: 'Graniteside, Harare',
  email: 'lightframealuminium@gmail.com',
  phoneDisplay: '+263 71 327 4410',
  phoneHref: 'tel:+263713274410',
  whatsappUrl: 'https://wa.me/263713274410',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'sliding-doors',
    number: '01',
    title: 'Sliding Doors',
    description:
      'Smooth-gliding patio and interior aluminium sliding doors built for natural light, weather sealing, and everyday durability.',
    placeholderLabel: 'Upload Sliding Doors Photo',
  },
  {
    id: 'cubicle-showers',
    number: '02',
    title: 'Cubicle Showers',
    description:
      'Neat, water-tight framed and semi-framed shower cubicles fitted with toughened safety glass and corrosion-resistant profiles.',
    placeholderLabel: 'Upload Cubicle Showers Photo',
  },
  {
    id: 'frameless-showers',
    number: '03',
    title: 'Frameless Showers',
    description:
      'Clean architectural 10mm toughened glass shower enclosures with minimalist chrome or matte hardware for modern bathrooms.',
    placeholderLabel: 'Upload Frameless Showers Photo',
  },
  {
    id: 'garage-doors',
    number: '04',
    title: 'Garage Doors',
    description:
      'Strong, low-maintenance aluminium garage doors engineered for residential security, smooth operation, and clean street appeal.',
    placeholderLabel: 'Upload Garage Doors Photo',
  },
  {
    id: 'aluminium-windows',
    number: '05',
    title: 'Aluminium Windows',
    description:
      'Custom casement, sliding, and fixed aluminium windows sized accurately for new builds, extensions, and home renovations.',
    placeholderLabel: 'Upload Aluminium Windows Photo',
  },
  {
    id: 'aluminium-doors',
    number: '06',
    title: 'Aluminium Doors',
    description:
      'Heavy-duty hinged entrance doors, French doors, and commercial shopfront doors built to handle daily wear and Harare weather.',
    placeholderLabel: 'Upload Aluminium Doors Photo',
  },
];

export const WHY_CHOOSE_US: AdvantageItem[] = [
  {
    number: '01',
    title: 'Quality Materials',
    description:
      'We fabricate with durable aluminium extrusions, toughened safety glass, and reliable rollers, hinges, and locks.',
  },
  {
    number: '02',
    title: 'Expert Installation',
    description:
      'Every frame is measured, sealed, squared, and fitted by experienced installers for clean alignment and smooth operation.',
  },
  {
    number: '03',
    title: 'Affordable Prices',
    description:
      'Clear, competitive workshop-direct pricing with honest breakdowns for both residential homeowners and contractors.',
  },
  {
    number: '04',
    title: 'Fast Turnaround',
    description:
      'Efficient fabrication in our Graniteside workshop keeps your building or renovation schedule moving without unnecessary delays.',
  },
  {
    number: '05',
    title: 'Harare-Based',
    description:
      'Located on Shepperton Rd in Graniteside, Harare — easy to reach for consultations, workshop visits, and after-sales support.',
  },
];
