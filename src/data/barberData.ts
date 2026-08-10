export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  category: 'Haircuts & Fades' | 'Beard & Shaving' | 'Kids & Seniors' | 'Styling & Grooming';
  description: string;
  iconName: string;
  popular?: boolean;
  note?: string;
}

export interface OpeningHourDay {
  day: string;
  dayShort: string;
  dayIndex: number; // 0 = Sunday, 1 = Monday, ...
  hours: string;
  openTime: string; // e.g. "09:00"
  closeTime: string; // e.g. "17:30"
  isLateNight?: boolean;
}

export interface FeatureCard {
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  altText: string;
}

export const BUSINESS_INFO = {
  name: 'A1 CUTZ',
  tagline: 'Sharp Cuts. Clean Fades. Fresh Every Time.',
  supportingText: 'Professional barbering for men, students and kids in Belmont, NSW.',
  addressLine1: 'Central Shopping Centre',
  addressLine2: 'Shop 12/1 Singleton St, Belmont NSW 2280, Australia',
  suburb: 'Belmont, NSW 2280',
  phoneDisplay: '0423 655 030',
  phoneTel: 'tel:0423655030',
  googleMapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Shop+12%2F1+Singleton+St+Central+Shopping+Centre+Belmont+NSW+2280',
  googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.542898701974!2d151.6562090766299!3d-33.03608147355702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b73307a0ed501eb%3A0xc3cf9b35db66eb25!2sShop%2012%2F1%20Singleton%20St%2C%20Belmont%20NSW%202280%2C%20Australia!5e0!3m2!1sen!2sau!4v1710000000000!5m2!1sen!2sau'
};

export const OPENING_HOURS: OpeningHourDay[] = [
  { day: 'Monday', dayShort: 'Mon', dayIndex: 1, hours: '9:00 AM – 5:30 PM', openTime: '09:00', closeTime: '17:30' },
  { day: 'Tuesday', dayShort: 'Tue', dayIndex: 2, hours: '9:00 AM – 5:30 PM', openTime: '09:00', closeTime: '17:30' },
  { day: 'Wednesday', dayShort: 'Wed', dayIndex: 3, hours: '9:00 AM – 5:30 PM', openTime: '09:00', closeTime: '17:30' },
  { day: 'Thursday', dayShort: 'Thu', dayIndex: 4, hours: '9:00 AM – 7:30 PM', openTime: '09:00', closeTime: '19:30', isLateNight: true },
  { day: 'Friday', dayShort: 'Fri', dayIndex: 5, hours: '9:00 AM – 5:30 PM', openTime: '09:00', closeTime: '17:30' },
  { day: 'Saturday', dayShort: 'Sat', dayIndex: 6, hours: '9:00 AM – 5:00 PM', openTime: '09:00', closeTime: '17:00' },
  { day: 'Sunday', dayShort: 'Sun', dayIndex: 0, hours: '9:30 AM – 4:00 PM', openTime: '09:30', closeTime: '16:00' }
];

export const MENU_PRICING_BOARD = [
  { name: 'Haircut', price: '$35' },
  { name: 'Skin fade', price: '$40' },
  { name: 'Haircut and beard', price: '$60' },
  { name: 'High school', price: '$30' },
  { name: 'Kids', price: '$25' },
  { name: 'Pensioner', price: '$25' },
  { name: 'Buzz cut', price: '$25' },
  { name: 'Beard trim', price: '$25' },
  { name: 'Beard shave', price: '$30' }
];

export const MENU_FOOTNOTE = '*extra $5 for zero fade';

export const SERVICES: ServiceItem[] = [
  {
    id: 'haircut',
    name: 'Haircut',
    price: '$35',
    category: 'Haircuts & Fades',
    description: 'Precision scissor and clipper cut tailored to your personal style, finished with razor line-up.',
    iconName: 'Scissors'
  },
  {
    id: 'skin-fade',
    name: 'Skin Fade',
    price: '$40',
    category: 'Haircuts & Fades',
    description: 'Seamless blended skin fade transition down to the foil shaver or razor.',
    iconName: 'TrendingUp',
    popular: true,
    note: '*extra $5 for zero fade'
  },
  {
    id: 'haircut-and-beard',
    name: 'Haircut & Beard',
    price: '$60',
    category: 'Haircuts & Fades',
    description: 'The ultimate combo. Full haircut or fade combined with detailed beard sculpting, trim and hot towel finish.',
    iconName: 'Sparkles',
    popular: true
  },
  {
    id: 'high-school',
    name: 'High School Cut',
    price: '$30',
    category: 'Kids & Seniors',
    description: 'Fresh, modern haircut tailored specifically for high school students.',
    iconName: 'UserCheck'
  },
  {
    id: 'kids',
    name: 'Kids Cut',
    price: '$25',
    category: 'Kids & Seniors',
    description: 'Patient, comfortable and neat haircuts for primary school kids and toddlers.',
    iconName: 'Smile'
  },
  {
    id: 'pensioner',
    name: 'Pensioner Cut',
    price: '$25',
    category: 'Kids & Seniors',
    description: 'Classic traditional haircut and neat tidy-up for senior gentlemen.',
    iconName: 'UserCheck'
  },
  {
    id: 'buzz-cut',
    name: 'Buzz Cut',
    price: '$25',
    category: 'Haircuts & Fades',
    description: 'Clean uniform clipper cut across the scalp for a sharp, low-maintenance look.',
    iconName: 'Zap'
  },
  {
    id: 'beard-trim',
    name: 'Beard Trim',
    price: '$25',
    category: 'Beard & Shaving',
    description: 'Keep your beard sharp, neat and well-shaped with razor sharp edge line-ups.',
    iconName: 'Scissors'
  },
  {
    id: 'beard-shave',
    name: 'Beard Shave',
    price: '$30',
    category: 'Beard & Shaving',
    description: 'Traditional hot towel facial shave for a smooth, fresh and comfortable face feel.',
    iconName: 'Flame'
  },
  {
    id: 'hair-colouring',
    name: 'Hair Colouring',
    price: 'From $45',
    category: 'Styling & Grooming',
    description: 'Professional hair colouring, highlights and natural grey coverage tailored to your desired tone.',
    iconName: 'Palette'
  },
  {
    id: 'beard-conditioning',
    name: 'Beard Conditioning',
    price: '$15',
    category: 'Beard & Shaving',
    description: 'Deep hydrating oil and balm treatment to soften, condition and tame your beard.',
    iconName: 'Sparkles'
  },
  {
    id: 'eyebrow-trimming',
    name: 'Eyebrow & Ear Trim',
    price: '$10',
    category: 'Styling & Grooming',
    description: 'Neat shaping and tidy trim for stray or unruly eyebrow and ear hairs.',
    iconName: 'Sliders'
  }
];

export const WHY_CHOOSE_US: FeatureCard[] = [
  {
    title: 'Sharp & Clean Cuts',
    description: 'Professional grooming with high attention to detail on every fade, trim, and line-up.',
    iconName: 'Scissors'
  },
  {
    title: 'Men, Students & Kids',
    description: 'Welcoming cuts and grooming tailored for all ages, hair types and personal styles.',
    iconName: 'Users'
  },
  {
    title: 'Convenient Location',
    description: 'Easily accessible inside Central Shopping Centre in Belmont with ample nearby parking.',
    iconName: 'MapPin'
  },
  {
    title: 'Flexible Opening Hours',
    description: 'Open 7 days a week, including late night trading until 7:30 PM on Thursdays.',
    iconName: 'Clock'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'A1 CUTZ Official Metallic Wall Crest',
    category: 'Shop Vibe',
    imageUrl: '/src/assets/images/gold_silver_wall_crest_1786350861956.jpg',
    altText: 'A1 CUTZ Barbershop EST MMXXIII official metallic shield wall emblem with gold shield logo and silver filigree plate'
  }
];

/**
 * Calculates current open/closed status for A1 CUTZ according to Sydney local time
 */
export function getShopCurrentStatus(): { isOpen: boolean; text: string; details: string; todayHours: string } {
  // Get current time in Australia/Sydney timezone
  const now = new Date();
  const options: Intl.DateTimeFormatOptions = { timeZone: 'Australia/Sydney', hour12: false, weekday: 'short', hour: '2-digit', minute: '2-digit' };
  const formatter = new Intl.DateTimeFormat('en-US', options);
  const parts = formatter.formatToParts(now);
  
  let weekdayStr = '';
  let hourNum = 0;
  let minNum = 0;

  for (const p of parts) {
    if (p.type === 'weekday') weekdayStr = p.value;
    if (p.type === 'hour') hourNum = parseInt(p.value, 10);
    if (p.type === 'minute') minNum = parseInt(p.value, 10);
  }

  // Map weekdayStr to OpeningHours
  const dayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const currentDayIndex = dayMap[weekdayStr] ?? now.getDay();
  
  const todayConfig = OPENING_HOURS.find(d => d.dayIndex === currentDayIndex) || OPENING_HOURS[0];

  const currentMinutes = hourNum * 60 + minNum;

  // Parse open/close minutes
  const [openH, openM] = todayConfig.openTime.split(':').map(Number);
  const [closeH, closeM] = todayConfig.closeTime.split(':').map(Number);

  const openMinutes = openH * 60 + openM;
  const closeMinutes = closeH * 60 + closeM;

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;

  if (isOpen) {
    return {
      isOpen: true,
      text: 'OPEN NOW',
      details: `Closes at ${todayConfig.hours.split('–')[1].trim()} today`,
      todayHours: todayConfig.hours
    };
  } else {
    // Find next opening
    const nextDayIndex = (currentDayIndex + (currentMinutes >= closeMinutes ? 1 : 0)) % 7;
    const nextDayConfig = OPENING_HOURS.find(d => d.dayIndex === nextDayIndex) || OPENING_HOURS[0];
    const isTodayNotYetOpen = currentMinutes < openMinutes;

    return {
      isOpen: false,
      text: 'CLOSED NOW',
      details: isTodayNotYetOpen
        ? `Opens today at ${nextDayConfig.hours.split('–')[0].trim()}`
        : `Opens ${nextDayConfig.day} at ${nextDayConfig.hours.split('–')[0].trim()}`,
      todayHours: todayConfig.hours
    };
  }
}
