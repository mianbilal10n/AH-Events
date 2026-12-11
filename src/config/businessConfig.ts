/**
 * CENTRALIZED EDITABLE BUSINESS CONFIGURATION — AH EVENTS
 * -----------------------------------------------------------------------------
 * Update this single file to confirm business location, social media handles,
 * working hours, services, portfolio photography, and verified client reviews.
 * Optional fields left empty ("") are automatically hidden in the UI so no
 * unconfirmed information is ever fabricated or displayed.
 */

export interface BusinessConfigType {
  businessName: string;
  businessCategory: string;
  tagline: string;
  displayPhone: string;
  intlPhone: string;
  whatsappNumber: string;
  whatsappUrl: string;
  callUrl: string;
  // Optional fields — leave empty ("") until confirmed by the owner
  city: string;
  completeAddress: string;
  serviceAreas: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookUrl: string;
  businessEmail: string;
  workingHours: string;
  businessExperience: string;
  googleMapsEmbedUrl: string;
  googleMapsDirectionsUrl: string;
}

export const BUSINESS_CONFIG: BusinessConfigType = {
  businessName: 'AH Events',
  businessCategory: 'Event Decorator / Event Decoration',
  tagline: 'EVENTS · DECOR · CELEBRATIONS',
  displayPhone: '0326 5416341',
  intlPhone: '+92 326 5416341',
  whatsappNumber: '923265416341',
  whatsappUrl: 'https://wa.me/923265416341',
  callUrl: 'tel:+923265416341',

  // [OWNER TO CONFIRM] — Leave empty to keep hidden until confirmed
  city: '',
  completeAddress: '',
  serviceAreas: '',
  instagramHandle: '',
  instagramUrl: '',
  facebookUrl: '',
  businessEmail: '',
  workingHours: '',
  businessExperience: '',
  googleMapsEmbedUrl: '',
  googleMapsDirectionsUrl: '',
};

export const GENERATED_IMAGES = {
  weddingStage: '/src/assets/images/hero_wedding_stage_1796982911182.jpg',
  mehndiDecor: '/src/assets/images/hero_mehndi_decor_1796982909688.jpg',
  floralReception: '/src/assets/images/hero_floral_reception_1796982910606.jpg',
  beforeVenue: '/src/assets/images/before_empty_venue_1796982911593.jpg',
  afterVenue: '/src/assets/images/after_decorated_venue_1796982913018.jpg',
  tableStyling: '/src/assets/images/about_arch_styling_1796982911607.jpg',
} as const;

export interface ServiceItem {
  id: string;
  confirmed: boolean;
  titleEn: string;
  titleUr: string;
  shortDescEn: string;
  shortDescUr: string;
  detailsEn: string;
  detailsUr: string;
  image: string;
  imageAltEn: string;
  imagePosition?: string;
  gridSpan?: 'featured' | 'wide' | 'standard';
  galleryCategory: string;
  whatsappTopic: string;
}

/**
 * Editable Service List — Toggle `confirmed: false` to hide any service not offered.
 */
export const SERVICES_CONFIG: ServiceItem[] = [
  {
    id: 'wedding-stage',
    confirmed: true,
    titleEn: 'Wedding Stage Decoration',
    titleUr: 'ویڈنگ اسٹیج ڈیکوریشن',
    shortDescEn:
      'Grand architectural stage backdrops, bespoke arches, chandelier illumination, and sculpted floral framing.',
    shortDescUr:
      'شاہانہ اسٹیج بیک ڈراپس، خوبصورت محرابیں، فانوس کی روشنی اور تازہ پھولوں کی دلکش سجاوٹ۔',
    detailsEn:
      'Every wedding stage is designed as a commanding focal centerpiece tailored to your venue proportions, seating layout, and personal color palette.',
    detailsUr:
      'ہر ویڈنگ اسٹیج کو آپ کے ہال، نشستوں کی ترتیب اور پسندیدہ رنگوں کے مطابق نہایت نفاست سے ڈیزائن کیا جاتا ہے۔',
    image: GENERATED_IMAGES.weddingStage,
    imageAltEn: 'Luxury Pakistani wedding stage decoration with champagne gold arches and ivory roses',
    imagePosition: 'object-center',
    gridSpan: 'featured',
    galleryCategory: 'Wedding Stages',
    whatsappTopic: 'Wedding Stage Decoration',
  },
  {
    id: 'mehndi-decoration',
    confirmed: true,
    titleEn: 'Mehndi Decoration',
    titleUr: 'مہندی ڈیکوریشن',
    shortDescEn:
      'Festive draped canopies, marigold and jasmine garlands, ornate jhoola seating, and warm lantern ambiance.',
    shortDescUr:
      'رنگارنگ ریشمی قناتیں، گیندے اور چنبیلی کے ہار، سجا ہوا جھولا اور مدھم لالٹین کی روشنی۔',
    detailsEn:
      'Rich cultural textures, glowing fairy canopies, and handcrafted seating arrangements that celebrate traditional warmth with refined taste.',
    detailsUr:
      'روایتی ثقافتی رنگ، جھلملاتی روشنیاں اور نفیس نشستیں جو مہندی کی شام کو یادگار بناتی ہیں۔',
    image: GENERATED_IMAGES.mehndiDecor,
    imageAltEn: 'Pakistani Mehndi decoration with draped silk canopy, marigold garlands, and jhoola',
    imagePosition: 'object-center',
    gridSpan: 'standard',
    galleryCategory: 'Mehndi',
    whatsappTopic: 'Mehndi Decoration',
  },
  {
    id: 'mayun-decoration',
    confirmed: true,
    titleEn: 'Mayun Decoration',
    titleUr: 'مایوں ڈیکوریشن',
    shortDescEn:
      'Sunlit marigold backdrops, woven cane accents, saffron silk drapes, and intimate floor-seating setups.',
    shortDescUr:
      'گیندے کے پھولوں کا پس منظر، زعفرانی ریشمی پردے اور روایتی گھریلو نشستوں کی خوبصورت ترتیب۔',
    detailsEn:
      'Thoughtfully proportioned for courtyards, rooftops, and drawing rooms with vibrant yellow and ivory floral artistry.',
    detailsUr:
      'گھر کے صحن، چھت یا ہال کے لیے زرد اور سفید پھولوں کی دلکش اور پروقار سجاوٹ۔',
    image: GENERATED_IMAGES.mehndiDecor,
    imageAltEn: 'Warm marigold and saffron silk Mayun celebration setup with brass lanterns',
    imagePosition: 'object-left',
    gridSpan: 'standard',
    galleryCategory: 'Mayun',
    whatsappTopic: 'Mayun Decoration',
  },
  {
    id: 'nikkah-decoration',
    confirmed: true,
    titleEn: 'Nikkah Decoration',
    titleUr: 'نکاح ڈیکوریشن',
    shortDescEn:
      'Serene ivory and champagne draping, delicate floral dividers, and refined seating for sacred vows.',
    shortDescUr:
      'پروقار سفید اور گولڈن پردے، نازک پھولوں کی سجاوٹ اور نکاح کی تقریب کے لیے پرسکون ماحول۔',
    detailsEn:
      'Soft pearl palettes, sheer organza curtains, and graceful white orchid arrangements crafted for daytime or evening ceremonies.',
    detailsUr:
      'سفید اور سنہری رنگوں کا امتزاج اور آرکڈ پھولوں کی آرائش جو دن یا رات کی تقریب کو باوقار بناتی ہے۔',
    image: GENERATED_IMAGES.floralReception,
    imageAltEn: 'Ivory silk draped Nikkah reception setup with white orchids and gold candelabras',
    imagePosition: 'object-right',
    gridSpan: 'standard',
    galleryCategory: 'Nikkah',
    whatsappTopic: 'Nikkah Decoration',
  },
  {
    id: 'barat-decoration',
    confirmed: true,
    titleEn: 'Barat Decoration',
    titleUr: 'بارات ڈیکوریشن',
    shortDescEn:
      'Regal champagne gold arches, grand ballroom chandeliers, candlelit walkways, and royal stage sofas.',
    shortDescUr:
      'شاہانہ گولڈن محرابیں، کرسٹل فانوس، شمعوں سے سجی راہداری اور دلکش اسٹیج سیٹنگ۔',
    detailsEn:
      'Designed for grand entrances and timeless photography with layered floral walls, warm uplighting, and opulent drapery.',
    detailsUr:
      'شاندار استقبالیہ اور یادگار فوٹوگرافی کے لیے تہہ دار پھولوں اور مدھم سنہری روشنی کا حسین امتزاج۔',
    image: GENERATED_IMAGES.afterVenue,
    imageAltEn: 'Grand Barat hall decoration with towering floral arch and candlelit banquet tables',
    imagePosition: 'object-center',
    gridSpan: 'standard',
    galleryCategory: 'Barat',
    whatsappTopic: 'Barat Decoration',
  },
  {
    id: 'walima-decoration',
    confirmed: true,
    titleEn: 'Walima Decoration',
    titleUr: 'ولیمہ ڈیکوریشن',
    shortDescEn:
      'Soft dusty rose and ivory florals, crystal candelabras, silk table runners, and romantic candlelight.',
    shortDescUr:
      'ہلکے گلابی اور سفید پھول، کرسٹل کینڈل اسٹینڈز اور ریشمی ٹیبل رنرز کے ساتھ نفیس آرائش۔',
    detailsEn:
      'An understated, refined reception aesthetic pairing ethereal ceiling drapes with sculptural floral tablescapes.',
    detailsUr:
      'ولیمہ کی تقریب کے لیے نازک پھولوں، موم بتیوں اور ریشمی پردوں پر مشتمل نفیس اور دلکش ڈیزائن۔',
    image: GENERATED_IMAGES.floralReception,
    imageAltEn: 'Walima reception floral centerpiece with dusty rose blooms and gold candelabra',
    imagePosition: 'object-center',
    gridSpan: 'wide',
    galleryCategory: 'Walima',
    whatsappTopic: 'Walima Decoration',
  },
  {
    id: 'engagement-decoration',
    confirmed: true,
    titleEn: 'Engagement Decoration',
    titleUr: 'منگنی ڈیکوریشن',
    shortDescEn:
      'Intimate floral ring backdrops, warm fairy curtains, and bespoke seating for milestone celebrations.',
    shortDescUr:
      'منگنی کی تقریب کے لیے خوبصورت فلورل بیک ڈراپ، فیری لائٹس اور نفیس سیٹنگ۔',
    detailsEn:
      'Balanced, photogenic stage styling crafted to complement modern silhouettes and intimate family gatherings.',
    detailsUr:
      'خاندانی تقریب اور خوبصورت تصاویر کے لیے متوازن اور دلکش اسٹیج اسٹائلنگ۔',
    image: GENERATED_IMAGES.weddingStage,
    imageAltEn: 'Romantic engagement stage backdrop with warm fairy lights and blush florals',
    imagePosition: 'object-right',
    gridSpan: 'standard',
    galleryCategory: 'Engagement',
    whatsappTopic: 'Engagement Decoration',
  },
  {
    id: 'birthday-decoration',
    confirmed: true,
    titleEn: 'Birthday Decoration',
    titleUr: 'سالگرہ ڈیکوریشن',
    shortDescEn:
      'Tailored milestone backdrops, bespoke table styling, soft florals, and curated celebration accents.',
    shortDescUr:
      'سالگرہ کے لیے خصوصی تھیم بیک ڈراپ، ٹیبل اسٹائلنگ اور خوشگوار سجاوٹ۔',
    detailsEn:
      'From refined adult dinner soirées to joyful family milestone birthdays styled with cohesive palettes.',
    detailsUr:
      'بچوں اور بڑوں کی سالگرہ کی تقاریب کے لیے حسبِ منشا رنگوں اور تھیم کے مطابق خوبصورت سجاوٹ۔',
    image: GENERATED_IMAGES.tableStyling,
    imageAltEn: 'Bespoke luxury dinner table styling with candlesticks and garden roses',
    imagePosition: 'object-center',
    gridSpan: 'standard',
    galleryCategory: 'Birthdays',
    whatsappTopic: 'Birthday Decoration',
  },
  {
    id: 'floral-decoration',
    confirmed: true,
    titleEn: 'Floral Decoration',
    titleUr: 'فلورل ڈیکوریشن',
    shortDescEn:
      'Sculpted floral arches, cascading table runners, suspended ceiling botanicals, and fresh bloom accents.',
    shortDescUr:
      'پھولوں کی محرابیں، ٹیبل سینٹر پیسز، اور چھت سے آویزاں خوبصورت گلدستوں کی آرائش۔',
    detailsEn:
      'Thoughtfully composed arrangements blending garden roses, orchids, foliage, and seasonal blooms.',
    detailsUr:
      'تازہ گلاب، آرکڈ اور موسمی پھولوں کی فنکارانہ ترتیب جو ہر تقریب میں تازگی بکھیر دے۔',
    image: GENERATED_IMAGES.tableStyling,
    imageAltEn: 'Sculpted ivory and dusty rose floral arrangement with gold taper candles',
    imagePosition: 'object-top',
    gridSpan: 'standard',
    galleryCategory: 'Floral Decoration',
    whatsappTopic: 'Floral Decoration',
  },
  {
    id: 'event-entrance',
    confirmed: true,
    titleEn: 'Event Entrance Decoration',
    titleUr: 'ایونٹ انٹرنس ڈیکوریشن',
    shortDescEn:
      'Welcoming floral tunnels, candle-lined walkways, draped portals, and atmospheric arrival lighting.',
    shortDescUr:
      'پھولوں سے سجی داخلی راہداری، شمعوں کا راستہ اور مہمانوں کے استقبال کے لیے شاندار آرائش۔',
    detailsEn:
      'Set the tone from the very first step with architectural entrance arches and warm evening illumination.',
    detailsUr:
      'تقریب میں قدم رکھتے ہی شاندار تاثر قائم کرنے کے لیے دلکش داخلی محرابیں اور روشنیاں۔',
    image: GENERATED_IMAGES.afterVenue,
    imageAltEn: 'Grand floral entrance arch and candlelit walkway inside a luxury reception hall',
    imagePosition: 'object-top',
    gridSpan: 'standard',
    galleryCategory: 'Wedding Stages',
    whatsappTopic: 'Event Entrance Decoration',
  },
  {
    id: 'bridal-stage-styling',
    confirmed: true,
    titleEn: 'Bridal Stage Styling',
    titleUr: 'برائیڈل اسٹیج اسٹائلنگ',
    shortDescEn:
      'Custom tufted bridal seating, ornate side urns, layered silk drapery, and flattering portrait lighting.',
    shortDescUr:
      'دلہن کے لیے خاص سجا ہوا صوفہ، ریشمی پردے، پھولوں کے گملے اور دلکش پورٹریٹ لائٹنگ۔',
    detailsEn:
      'Crafted with meticulous attention to framing and lighting warmth so every portrait looks effortless.',
    detailsUr:
      'ہر تصویر میں دلکشی اور نکھار لانے کے لیے روشنی، رنگ اور بیٹھنے کی ترتیب پر خاص توجہ۔',
    image: GENERATED_IMAGES.weddingStage,
    imageAltEn: 'Bridal stage sofa surrounded by lush cream and blush floral pillars',
    imagePosition: 'object-bottom',
    gridSpan: 'standard',
    galleryCategory: 'Wedding Stages',
    whatsappTopic: 'Bridal Stage Styling',
  },
  {
    id: 'home-event-decoration',
    confirmed: true,
    titleEn: 'Home Event Decoration',
    titleUr: 'ہوم ایونٹ ڈیکوریشن',
    shortDescEn:
      'Tailored indoor and courtyard transformations bringing luxury event aesthetics into private residences.',
    shortDescUr:
      'گھر کے اندر یا لان میں نجی تقاریب کے لیے نفیس، آرام دہ اور شاہانہ سجاوٹ۔',
    detailsEn:
      'Scaled thoughtfully for family homes—combining compact stage backdrops, lounge cushions, and warm string lights.',
    detailsUr:
      'گھریلو ماحول اور جگہ کی مناسبت سے خوبصورت بیک ڈراپ، آرام دہ نشستیں اور مدھم روشنی۔',
    image: GENERATED_IMAGES.mehndiDecor,
    imageAltEn: 'Intimate home courtyard event decoration with warm lanterns and floral garlands',
    imagePosition: 'object-right',
    gridSpan: 'standard',
    galleryCategory: 'Mayun',
    whatsappTopic: 'Home Event Decoration',
  },
];

export interface DecorationStyleItem {
  id: string;
  key: 'royal-gold' | 'floral-romance' | 'modern-minimal' | 'traditional-pakistani';
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  descEn: string;
  descUr: string;
  paletteSwatches: string[];
  image: string;
  imageAltEn: string;
  plannerLabelEn: string;
  plannerLabelUr: string;
}

export const DECORATION_STYLES_CONFIG: DecorationStyleItem[] = [
  {
    id: 'royal-gold',
    key: 'royal-gold',
    titleEn: 'Royal Gold Elegance',
    titleUr: 'شاہانہ گولڈ ایلیگنس',
    subtitleEn: 'Grandeur · Champagne Archways · Crystal Glow',
    subtitleUr: 'شان و شوکت · سنہری محرابیں · کرسٹل روشنی',
    descEn:
      'Architectural champagne-gold frames, cascading ivory blossoms, warm crystal chandeliers, and regal upholstery crafted for grand Barat and reception evenings.',
    descUr:
      'شاہانہ سنہری محرابیں، سفید پھولوں کی آبشار، کرسٹل فانوس اور باوقار صوفہ سیٹنگ جو بارات اور ولیمہ کی شام کو یادگار بنائے۔',
    paletteSwatches: ['#C6A46A', '#FAF7F0', '#29221D', '#E6D3A5'],
    image: GENERATED_IMAGES.weddingStage,
    imageAltEn: 'Royal Gold Elegance wedding stage decoration with crystal chandeliers',
    plannerLabelEn: 'Royal Gold',
    plannerLabelUr: 'رائل گولڈ',
  },
  {
    id: 'floral-romance',
    key: 'floral-romance',
    titleEn: 'Floral Romance',
    titleUr: 'فلورل رومانس',
    subtitleEn: 'Garden Blooms · Dusty Rose · Candlelight',
    subtitleUr: 'تازہ گلاب · ڈسٹی روز · شمعوں کی روشنی',
    descEn:
      'Lush arrangements of ivory garden roses, dusty rose blooms, eucalyptus greenery, and tall brushed gold taper candles for romantic Nikkah and Walima gatherings.',
    descUr:
      'سفید اور ہلکے گلابی گلاب، تازہ سبز پتے اور سنہری شمع دانوں کے ساتھ نکاح اور ولیمہ کی تقاریب کے لیے رومانوی ماحول۔',
    paletteSwatches: ['#C99A9B', '#FFFDF8', '#455448', '#C6A46A'],
    image: GENERATED_IMAGES.floralReception,
    imageAltEn: 'Floral Romance wedding reception with white orchids and dusty rose centerpieces',
    plannerLabelEn: 'Floral Romance',
    plannerLabelUr: 'فلورل رومانس',
  },
  {
    id: 'modern-minimal',
    key: 'modern-minimal',
    titleEn: 'Modern Minimal',
    titleUr: 'ماڈرن منیمل',
    subtitleEn: 'Sculptural Lines · Warm Ivory · Quiet Luxury',
    subtitleUr: 'نفیس خطوط · آئیوری · سادہ وقار',
    descEn:
      'Clean architectural silhouettes, flowing neutral silk drapery, intentional negative space, and curated botanical accents for refined contemporary celebrations.',
    descUr:
      'نفاست سے تراشے ہوئے ڈیزائن، ہلکے ریشمی پردے اور متوازن سجاوٹ جو جدید اور باوقار ذوق کی عکاسی کرتی ہے۔',
    paletteSwatches: ['#FAF7F0', '#E9DFD0', '#756B61', '#C6A46A'],
    image: GENERATED_IMAGES.tableStyling,
    imageAltEn: 'Modern Minimal table styling with silk linen runner and ivory candles',
    plannerLabelEn: 'Modern Minimal',
    plannerLabelUr: 'ماڈرن منیمل',
  },
  {
    id: 'traditional-pakistani',
    key: 'traditional-pakistani',
    titleEn: 'Traditional Pakistani',
    titleUr: 'روایتی پاکستانی انداز',
    subtitleEn: 'Marigold & Jasmine · Silk Canopies · Brass Lanterns',
    subtitleUr: 'گیندے اور چنبیلی · ریشمی قنات · پیتل کے لالٹین',
    descEn:
      'Celebratory saffron and gold silk draping, fresh marigold and mogra garlands, carved wooden jhoolas, and glowing brass lanterns rooted in timeless heritage.',
    descUr:
      'گیندے اور چنبیلی کے ہار، زعفرانی اور سنہری ریشمی پردے، نقش و نگار والا جھولا اور روایتی لالٹین کی روشنی۔',
    paletteSwatches: ['#A77C32', '#C6A46A', '#455448', '#E9DFD0'],
    image: GENERATED_IMAGES.mehndiDecor,
    imageAltEn: 'Traditional Pakistani Mehndi decor with marigold garlands and carved jhoola',
    plannerLabelEn: 'Traditional Colors',
    plannerLabelUr: 'روایتی رنگ',
  },
];

export interface PortfolioItem {
  id: string;
  category:
    | 'Wedding Stages'
    | 'Mehndi'
    | 'Mayun'
    | 'Nikkah'
    | 'Barat'
    | 'Walima'
    | 'Engagement'
    | 'Birthdays'
    | 'Floral Decoration';
  titleEn: string;
  titleUr: string;
  subtitleEn: string;
  subtitleUr: string;
  image: string;
  imagePosition?: string;
  aspect?: 'tall' | 'wide' | 'square';
}

/**
 * Editable Portfolio / Concept Showcase Array
 * Replace image URLs with AH Events' completed photography when ready.
 */
export const PORTFOLIO_GALLERY_CONFIG: PortfolioItem[] = [
  {
    id: 'p-1',
    category: 'Wedding Stages',
    titleEn: 'Champagne Arch & Crystal Chandelier Stage',
    titleUr: 'شیمپین محراب اور کرسٹل فانوس اسٹیج',
    subtitleEn: 'Signature Stage Concept · Gold & Ivory',
    subtitleUr: 'سگنیچر اسٹیج ڈیزائن · سنہری اور سفید',
    image: GENERATED_IMAGES.weddingStage,
    imagePosition: 'object-center',
    aspect: 'wide',
  },
  {
    id: 'p-2',
    category: 'Mehndi',
    titleEn: 'Evening Courtyard Canopy & Carved Jhoola',
    titleUr: 'شام کی محفل، ریشمی قنات اور سجا ہوا جھولا',
    subtitleEn: 'Marigold, Jasmine & Brass Lanterns',
    subtitleUr: 'گیندے، چنبیلی اور پیتل کے لالٹین',
    image: GENERATED_IMAGES.mehndiDecor,
    imagePosition: 'object-center',
    aspect: 'wide',
  },
  {
    id: 'p-3',
    category: 'Walima',
    titleEn: 'Orchid & Dusty Rose Banquet Tablescape',
    titleUr: 'آرکڈ اور گلابی پھولوں کی ضیافت میز',
    subtitleEn: 'Brushed Gold Candelabras & Silk Drapery',
    subtitleUr: 'سنہری شمع دان اور ریشمی پردے',
    image: GENERATED_IMAGES.floralReception,
    imagePosition: 'object-center',
    aspect: 'wide',
  },
  {
    id: 'p-4',
    category: 'Floral Decoration',
    titleEn: 'Garden Rose & Taper Candle Detail',
    titleUr: 'تازہ گلاب اور شمع دان کی نفاست',
    subtitleEn: 'Botanical Table Centerpiece',
    subtitleUr: 'قدرتی پھولوں کا سینٹر پیس',
    image: GENERATED_IMAGES.tableStyling,
    imagePosition: 'object-center',
    aspect: 'tall',
  },
  {
    id: 'p-5',
    category: 'Barat',
    titleEn: 'Grand Ballroom Floral Arch Transformation',
    titleUr: 'شاہانہ بال روم اور پھولوں کی محراب',
    subtitleEn: 'Full Hall Styling & Overhead Wisteria',
    subtitleUr: 'مکمل ہال کی سجاوٹ اور لٹکتے پھول',
    image: GENERATED_IMAGES.afterVenue,
    imagePosition: 'object-center',
    aspect: 'wide',
  },
  {
    id: 'p-6',
    category: 'Nikkah',
    titleEn: 'Serene Ivory Drape & Lounge Stage',
    titleUr: 'پرسکون سفید ریشمی پردے اور نکاح اسٹیج',
    subtitleEn: 'Daylight & Warm Candlelight Concept',
    subtitleUr: 'نکاح کی تقریب کا نفیس تصور',
    image: GENERATED_IMAGES.floralReception,
    imagePosition: 'object-right',
    aspect: 'square',
  },
  {
    id: 'p-7',
    category: 'Mayun',
    titleEn: 'Saffron Silk & Marigold Festive Backdrop',
    titleUr: 'زعفرانی ریشم اور گیندے کے پھولوں کا بیک ڈراپ',
    subtitleEn: 'Traditional Warmth & Courtyard Styling',
    subtitleUr: 'روایتی مایوں کی خوبصورت ترتیب',
    image: GENERATED_IMAGES.mehndiDecor,
    imagePosition: 'object-left',
    aspect: 'square',
  },
  {
    id: 'p-8',
    category: 'Engagement',
    titleEn: 'Intimate Tufted Sofa & Fairy Light Wall',
    titleUr: 'منگنی کا خوبصورت صوفہ اور فیری لائٹس',
    subtitleEn: 'Champagne Gold & Soft Blush Palette',
    subtitleUr: 'سنہری اور ہلکے گلابی رنگوں کا امتزاج',
    image: GENERATED_IMAGES.weddingStage,
    imagePosition: 'object-bottom',
    aspect: 'square',
  },
  {
    id: 'p-9',
    category: 'Birthdays',
    titleEn: 'Bespoke Candlelit Celebration Table',
    titleUr: 'سالگرہ کی خاص موم بتیوں سے سجی میز',
    subtitleEn: 'Curated Dinner Soirée Concept',
    subtitleUr: 'نجی ضیافت کی نفیس سجاوٹ',
    image: GENERATED_IMAGES.tableStyling,
    imagePosition: 'object-bottom',
    aspect: 'tall',
  },
];

export interface TestimonialItem {
  id: string;
  clientName: string;
  eventType: string;
  quoteEn: string;
  quoteUr: string;
}

/**
 * Editable Testimonials Array
 * Keep empty until genuine verified client reviews are supplied by the owner.
 * Example entry:
 * {
 *   id: 'rev-1',
 *   clientName: 'Client Name',
 *   eventType: 'Walima Reception',
 *   quoteEn: 'Verified client review text...',
 *   quoteUr: 'تصدیق شدہ کلائنٹ کی رائے...',
 * }
 */
export const TESTIMONIALS_CONFIG: TestimonialItem[] = [];

export interface FAQItem {
  id: string;
  questionEn: string;
  questionUr: string;
  answerEn: string;
  answerUr: string;
}

export const FAQ_CONFIG: FAQItem[] = [
  {
    id: 'faq-1',
    questionEn: 'How early should I book event decoration?',
    questionUr: 'ایونٹ ڈیکوریشن کی بکنگ کتنی جلدی کرانی چاہیے؟',
    answerEn:
      'We recommend reaching out on WhatsApp as soon as your event date and venue are finalized—especially during peak wedding months—so our team can reserve your date and prepare your custom styling concept.',
    answerUr:
      'تقریب کی تاریخ اور جگہ طے ہوتے ہی واٹس ایپ پر رابطہ کرنا بہتر ہے، خاص طور پر شادیوں کے سیزن میں، تاکہ ہم آپ کی تاریخ محفوظ کر کے خصوصی ڈیزائن تیار کر سکیں۔',
  },
  {
    id: 'faq-2',
    questionEn: 'Can I request a customized decoration theme?',
    questionUr: 'کیا میں اپنی پسند کا کسٹمائزڈ تھیم بنوا سکتا ہوں؟',
    answerEn:
      'Yes. Every setup can be tailored around your preferred color palette, floral selections, stage layout, and lighting mood. Share your ideas with us to confirm feasibility for your venue.',
    answerUr:
      'جی ہاں۔ ہر سجاوٹ کو آپ کے پسندیدہ رنگوں، پھولوں، اسٹیج ڈیزائن اور روشنیوں کے مطابق ڈھالا جا سکتا ہے۔',
  },
  {
    id: 'faq-3',
    questionEn: 'Do you decorate home events?',
    questionUr: 'کیا آپ گھروں میں ہونے والی تقاریب کی سجاوٹ بھی کرتے ہیں؟',
    answerEn:
      'Yes, we style intimate home celebrations including Mayun, Mehndi, Nikkah, engagements, and birthdays. Send us your space dimensions or photos on WhatsApp so we can recommend the best layout.',
    answerUr:
      'جی ہاں، ہم گھروں میں مایوں، مہندی، نکاح، منگنی اور سالگرہ کی تقاریب کی سجاوٹ بھی کرتے ہیں۔ مناسب ڈیزائن کے لیے ہمیں جگہ کی تفصیلات یا تصاویر واٹس ایپ کریں۔',
  },
  {
    id: 'faq-4',
    questionEn: 'Can I share inspiration photographs?',
    questionUr: 'کیا میں اپنی پسند کی حوالہ جاتی تصاویر شیئر کر سکتا ہوں؟',
    answerEn:
      'Absolutely. Feel free to send inspiration photos, color swatches, or moodboards directly via WhatsApp so our styling team can craft a cohesive setup inspired by your vision.',
    answerUr:
      'بے شک۔ آپ واٹس ایپ پر اپنی پسند کی تصاویر یا رنگوں کے نمونے بھیج سکتے ہیں تاکہ ہماری ٹیم آپ کے تصور کے مطابق سجاوٹ ترتیب دے سکے۔',
  },
  {
    id: 'faq-5',
    questionEn: 'Do you provide wedding stage decoration?',
    questionUr: 'کیا آپ ویڈنگ اسٹیج ڈیکوریشن کی سہولت فراہم کرتے ہیں؟',
    answerEn:
      'Yes. Bespoke wedding stage styling for Nikkah, Mehndi, Barat, and Walima—including backdrop arches, floral pillars, seating, and lighting—is one of our primary offerings.',
    answerUr:
      'جی ہاں۔ نکاح، مہندی، بارات اور ولیمہ کے لیے خوبصورت اسٹیج بیک ڈراپ، پھولوں، صوفے اور روشنیوں کی مکمل سجاوٹ ہماری بنیادی خدمات میں شامل ہے۔',
  },
  {
    id: 'faq-6',
    questionEn: 'How can I request a quotation?',
    questionUr: 'کوٹیشن حاصل کرنے کا کیا طریقہ ہے؟',
    answerEn:
      'Use our 5-step Event Planner above or tap any WhatsApp button to share your event type, date, approximate guest count, and location. We will respond directly with personalized options.',
    answerUr:
      'اوپر موجود ایونٹ پلانر استعمال کریں یا کسی بھی واٹس ایپ بٹن پر کلک کر کے تقریب کی نوعیت، تاریخ، مہمانوں کی تعداد اور مقام کی تفصیلات بھیجیں۔',
  },
];
