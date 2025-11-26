// Mock data for the African business directory

export const categories = [
  { id: 1, name: 'Electronics', icon: '🔌', subcategories: [] },
  { id: 2, name: 'Restaurants', icon: '🍽️', subcategories: [] },
  { id: 3, name: 'Fashion & Retail', icon: '👗', subcategories: [] },
  { id: 4, name: 'Health & Beauty', icon: '💄', subcategories: [] },
  { id: 5, name: 'Hotels & Lodging', icon: '🏨', subcategories: [] },
  { id: 6, name: 'Auto Services', icon: '🚗', subcategories: [] },
  { 
    id: 7, 
    name: 'Professional Services', 
    icon: '💼',
    subcategories: [
      { id: 71, name: 'Legal Services', icon: '⚖️' },
      { id: 72, name: 'Accounting & Finance', icon: '📊' },
      { id: 73, name: 'Marketing & Advertising', icon: '📢' },
      { id: 74, name: 'IT & Tech Support', icon: '💻' },
      { id: 75, name: 'Consulting', icon: '🤝' },
      { id: 76, name: 'Real Estate', icon: '🏢' }
    ]
  },
  { id: 8, name: 'Entertainment', icon: '🎭', subcategories: [] }
];

// Calculate actual business counts per category
export const getCategoryWithCounts = () => {
  return categories.map(cat => {
    const count = businesses.filter(b => b.category === cat.name).length;
    const subcategoriesWithCounts = cat.subcategories.map(sub => ({
      ...sub,
      count: businesses.filter(b => b.subcategory === sub.name).length
    }));
    return {
      ...cat,
      count,
      subcategories: subcategoriesWithCounts
    };
  });
};

export const businesses = [
  // ELECTRONICS
  {
    id: 1,
    name: 'CityHub Electronics Kenya',
    category: 'Electronics',
    address: 'Kimathi House, Third Floor, Room 303, Nairobi, Kenya',
    phone: '+254 706 000 000',
    website: 'https://www.cityhub.co.ke/',
    googleProfile: 'https://maps.app.goo.gl/UfDa6eKjCRoh6fFq7',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800',
    description: 'Leading electronics retailer offering the latest gadgets, computers, and home appliances with excellent customer service.',
    hours: 'Mon-Sat: 9:00 AM - 7:00 PM',
    verified: false
  },
  {
    id: 2,
    name: 'K-Technics',
    category: 'Electronics',
    address: 'Munyu Rd, Nairobi, Kenya Inside White Ash Shopping Complex',
    phone: '+254 712 800 000',
    website: 'https://www.ktechnics.com/',
    googleProfile: 'https://maps.app.goo.gl/VBatJnFMFC4fMheB9',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800',
    description: 'Premium tech solutions provider specializing in computers, laptops, and IT accessories for businesses and individuals.',
    hours: 'Mon-Fri: 8:30 AM - 6:00 PM, Sat: 10:00 AM - 4:00 PM',
    verified: false
  },
  {
    id: 3,
    name: 'Zentech Electronics Kenya',
    category: 'Electronics',
    address: 'The Bazaar Plaza, Moi Avenue, 10th Floor, Wing A Suite 1038, Nairobi, Kenya',
    phone: '+254 739 200 000',
    website: 'https://zentechelectronics.com/',
    googleProfile: 'https://maps.app.goo.gl/N3NiLiQaPf3Dx1ro6',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=800',
    description: 'Your one-stop shop for consumer electronics, mobile phones, and smart home devices with competitive pricing.',
    hours: 'Mon-Sun: 9:00 AM - 8:00 PM',
    verified: false
  },
  // RESTAURANTS
  {
    id: 4,
    name: 'Mama Oliech Restaurant',
    category: 'Restaurants',
    address: 'Marcus Garvey Road, Upper Hill Estate, Nairobi, Kenya',
    phone: '+254 722 345 678',
    website: 'https://mamaoliech.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1604909052743-94e838986d24?w=800',
    description: 'Authentic Kenyan cuisine specializing in deep-fried tilapia from Lake Nakuru, served with ugali and kachumbari in a casual setting.',
    hours: 'Mon-Sun: 10:00 AM - 10:00 PM',
    verified: false
  },
  {
    id: 5,
    name: 'The Carnivore Restaurant',
    category: 'Restaurants',
    address: 'Langata Road, Nairobi, Kenya',
    phone: '+254 20 605 933',
    website: 'https://tamarind.co.ke/the-carnivore',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=800',
    description: 'Famous Nairobi steakhouse featuring the Beast of a Feast - exotic game meats including ostrich, camel, and crocodile carved at your table.',
    hours: 'Mon-Sun: 12:00 PM - 11:00 PM',
    verified: false
  },
  {
    id: 6,
    name: 'INTI Nikkei Cuisine',
    category: 'Restaurants',
    address: '20th Floor, One Africa Place, Westlands, Nairobi, Kenya',
    phone: '+254 700 123 456',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=800',
    description: 'Nikkei fusion blending Japanese precision with Peruvian zest, featuring ceviches, sushi, tiraditos with 360-degree Nairobi views.',
    hours: 'Tue-Sun: 12:00 PM - 11:00 PM',
    verified: false
  },
  // FASHION & RETAIL
  {
    id: 7,
    name: 'Kitu Kali Africa',
    category: 'Fashion & Retail',
    address: 'Sarit Centre, 1st Floor, Nairobi, Kenya',
    phone: '+254 726 123 456',
    website: 'https://www.kitukali.com',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
    description: 'Vibrant African fashion brand offering contemporary clothing, accessories, and home décor celebrating African heritage.',
    hours: 'Mon-Sat: 9:30 AM - 7:30 PM, Sun: 11:00 AM - 6:00 PM',
    verified: false
  },
  {
    id: 8,
    name: 'Fazal Luxury Boutique',
    category: 'Fashion & Retail',
    address: 'Yaya Shopping Centre, Nairobi, Kenya',
    phone: '+254 708 637 346',
    website: 'https://www.fazalkenya.com',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800',
    description: 'Premium mens designer clothing featuring brands like Emporio Armani, Hugo Boss, and Salvatore Ferragamo.',
    hours: 'Mon-Sat: 10:00 AM - 8:00 PM, Sun: 11:00 AM - 6:00 PM',
    verified: false
  },
  // HEALTH & BEAUTY
  {
    id: 9,
    name: 'Serenity Spa',
    category: 'Health & Beauty',
    address: 'Gigiri, Nairobi, Kenya',
    phone: '+254 700 789 012',
    website: 'https://serenityspa.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800',
    description: 'Luxury spa offering massages, facials, grooming, nail bar, and hair services across multiple Nairobi locations.',
    hours: 'Mon-Sun: 9:00 AM - 9:00 PM',
    verified: false
  },
  {
    id: 10,
    name: 'Oriki Spa',
    category: 'Health & Beauty',
    address: '14 Riverside, off Riverside Drive, Nairobi, Kenya',
    phone: '+254 759 928 556',
    website: 'https://www.orikigroup.com/pages/spa-in-nairobi',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800',
    description: 'Full body massage, hammam bath, steam room, Korean facials, and Swedish massage in a serene setting.',
    hours: 'Mon-Sun: 9:00 AM - 8:00 PM',
    verified: false
  },
  // HOTELS & LODGING
  {
    id: 11,
    name: 'Sarova Stanley',
    category: 'Hotels & Lodging',
    address: 'Kenyatta Avenue & Kimathi Street, Nairobi CBD, Kenya',
    phone: '+254 709 111 000',
    website: 'https://www.sarovahotels.com/stanley-nairobi/',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    description: 'Historic 5-star luxury hotel offering award-winning service, restaurants, bars, and business facilities.',
    hours: '24/7',
    verified: false
  },
  {
    id: 12,
    name: 'Nairobi Serena Hotel',
    category: 'Hotels & Lodging',
    address: 'City Center, Nairobi, Kenya',
    phone: '+254 20 282 2000',
    website: 'https://serenahotels.com',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
    description: 'Luxury hotel in the heart of Nairobi offering world-class amenities and warm Kenyan hospitality.',
    hours: '24/7',
    verified: false
  },
  // AUTO SERVICES
  {
    id: 13,
    name: 'Automotive Doctor Motor Garage',
    category: 'Auto Services',
    address: 'Central Nairobi, Kenya',
    phone: '+254 700 949 906',
    website: 'https://automotivedoctor.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800',
    description: 'Engine diagnostics, brake repair, suspension, luxury vehicle repairs for Mercedes, BMW, Land Rover with genuine parts.',
    hours: 'Mon-Sat: 8:00 AM - 6:00 PM',
    verified: false
  },
  {
    id: 14,
    name: 'Bestcare Mechanic Garage',
    category: 'Auto Services',
    address: 'Nairobi and across Kenya',
    phone: '+254 722 466 091',
    website: 'https://bestcaremechanicgarage.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1632823469662-6f9d6a7674d6?w=800',
    description: 'Motor vehicle repair, maintenance, battery service, AC repair, and mobile mechanic services covering Nairobi.',
    hours: 'Mon-Sat: 7:00 AM - 7:00 PM',
    verified: false
  },
  // PROFESSIONAL SERVICES - Legal Services
  {
    id: 15,
    name: 'Wamae & Allen LLP',
    category: 'Professional Services',
    subcategory: 'Legal Services',
    address: 'Top Plaza, Kindaruma Drive, Off Ngong Road, Nairobi, Kenya',
    phone: '+254 701 278 289',
    website: 'https://wamaeallen.com',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800',
    description: 'Premier full-service law firm providing corporate law, litigation, and comprehensive legal solutions.',
    hours: 'Mon-Fri: 8:00 AM - 5:00 PM',
    verified: false
  },
  {
    id: 16,
    name: 'Githuku & Githuku Advocates LLP',
    category: 'Professional Services',
    subcategory: 'Legal Services',
    address: 'Kose Heights, Argwings Kodhek Road, Hurlingham, Nairobi, Kenya',
    phone: '+254 725 759 887',
    website: 'https://www.githukuadvocates.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800',
    description: 'Full-service legal solutions for businesses, offering practical client-focused business law services.',
    hours: 'Mon-Fri: 8:30 AM - 5:30 PM',
    verified: false
  },
  // PROFESSIONAL SERVICES - Accounting & Finance
  {
    id: 17,
    name: 'GMK Accountants LLP',
    category: 'Professional Services',
    subcategory: 'Accounting & Finance',
    address: 'Westlands, Nairobi, Kenya',
    phone: '+254 738 271 457',
    website: 'https://gmkaccountants.com',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800',
    description: 'Auditing, tax advisory, business consulting, training, and outsourced accounting services for SMEs.',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
    verified: false
  },
  {
    id: 18,
    name: 'Deloitte Kenya',
    category: 'Professional Services',
    subcategory: 'Accounting & Finance',
    address: 'Deloitte Place, Waiyaki Way, Muthangari, Nairobi, Kenya',
    phone: '+254 719 039 000',
    website: 'https://www.deloitte.com/ke/en',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800',
    description: 'Global audit, assurance, tax, and business advisory services for listed companies, SMEs, and multinationals.',
    hours: 'Mon-Fri: 8:00 AM - 5:00 PM',
    verified: false
  },
  // PROFESSIONAL SERVICES - Marketing & Advertising
  {
    id: 19,
    name: 'KWETU Marketing Agency',
    category: 'Professional Services',
    subcategory: 'Marketing & Advertising',
    address: 'Nairobi, Kenya',
    phone: '+254 700 123 789',
    website: 'https://kwetumarketingagency.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?w=800',
    description: 'Award-winning experiential marketing, SEO, Google & YouTube ads, social media strategy, and radio advertising.',
    hours: 'Mon-Fri: 8:30 AM - 6:30 PM',
    verified: false
  },
  {
    id: 20,
    name: 'Wingu Creatives',
    category: 'Professional Services',
    subcategory: 'Marketing & Advertising',
    address: '4th Floor, Suite 404, Applewood Adams, Adams Arcade, Nairobi, Kenya',
    phone: '+254 711 234 567',
    website: 'https://wingucreatives.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    description: 'Top digital marketing agency offering SEO, social media, content marketing, and website design services.',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
    verified: false
  },
  // PROFESSIONAL SERVICES - IT & Tech Support
  {
    id: 21,
    name: 'iOSoft Technologies',
    category: 'Professional Services',
    subcategory: 'IT & Tech Support',
    address: 'Nairobi, Kenya',
    phone: '+254 722 888 999',
    website: 'https://iosoftsolutions.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800',
    description: 'Fully managed IT support, ICT consultancy, hardware and software support for businesses.',
    hours: 'Mon-Sat: 8:00 AM - 7:00 PM',
    verified: false
  },
  {
    id: 22,
    name: 'Hivebridge',
    category: 'Professional Services',
    subcategory: 'IT & Tech Support',
    address: 'Nairobi, Kenya',
    phone: '+254 700 555 444',
    website: 'https://hive.co.ke/it-support',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
    description: 'IT support, networking, graphics, web design, and server management experts for Kenyan businesses.',
    hours: 'Mon-Fri: 8:00 AM - 6:00 PM',
    verified: false
  },
  // PROFESSIONAL SERVICES - Consulting
  {
    id: 23,
    name: 'Boston Consulting Group Kenya',
    category: 'Professional Services',
    subcategory: 'Consulting',
    address: 'Nairobi, Kenya',
    phone: '+254 11 105 1760',
    website: 'https://www.bcg.com/offices/nairobi',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
    description: 'Leading global consulting firm offering strategic business consulting and transformation services.',
    hours: 'Mon-Fri: 9:00 AM - 6:00 PM',
    verified: false
  },
  {
    id: 24,
    name: 'Grant Thornton Kenya',
    category: 'Professional Services',
    subcategory: 'Consulting',
    address: 'Nairobi, Kenya',
    phone: '+254 700 333 222',
    website: 'https://www.grantthornton.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800',
    description: 'Business consulting, audit, tax, and advisory services for growth-focused organizations.',
    hours: 'Mon-Fri: 8:30 AM - 5:30 PM',
    verified: false
  },
  // PROFESSIONAL SERVICES - Real Estate
  {
    id: 25,
    name: 'Dunhill Consulting Ltd',
    category: 'Professional Services',
    subcategory: 'Real Estate',
    address: 'Hevea Court, Block A3, No.15 Eldama Ravine Road, Westlands, Nairobi, Kenya',
    phone: '+254 720 911 136',
    website: 'https://dunhillconsulting.com',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800',
    description: 'Property management, serviced apartments, and real estate marketing for commercial and residential properties.',
    hours: 'Mon-Sat: 9:00 AM - 6:00 PM',
    verified: false
  },
  {
    id: 26,
    name: 'Knight Frank Kenya',
    category: 'Professional Services',
    subcategory: 'Real Estate',
    address: 'Nairobi, Kenya',
    phone: '+254 711 123 456',
    website: 'https://knightfrank.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800',
    description: 'Leading real estate company offering comprehensive property services including sales, lettings, and valuations.',
    hours: 'Mon-Fri: 9:00 AM - 5:00 PM, Sat: 9:00 AM - 1:00 PM',
    verified: false
  },
  // ENTERTAINMENT
  {
    id: 27,
    name: 'Century Cinemax',
    category: 'Entertainment',
    address: 'Junction Mall, Westlands, Nairobi, Kenya',
    phone: '+254 709 111 888',
    website: 'https://centurycinemax.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800',
    description: 'Premier cinema with multiple locations including the only IMAX screen in Kenya, showing latest movies.',
    hours: 'Daily: 10:00 AM - 11:00 PM',
    verified: false
  },
  {
    id: 28,
    name: 'Kenya National Theatre',
    category: 'Entertainment',
    address: 'Harry Thuku Road, Nairobi, Kenya',
    phone: '+254 20 222 5506',
    website: 'https://nationaltheatre.co.ke',
    rating: null,
    reviewCount: 0,
    image: 'https://images.unsplash.com/photo-1503095396549-807759245b35?w=800',
    description: 'Historic performing arts theatre featuring drama, dance, music, and cultural performances.',
    hours: 'Mon-Sun: 9:00 AM - 6:00 PM (Show times vary)',
    verified: false
  }
];

export const reviews = [];

// Show first 4 businesses as featured
export const featuredBusinesses = businesses.slice(0, 4);
