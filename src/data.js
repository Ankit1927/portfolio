const B = import.meta.env.BASE_URL;
export const media = (p) => `${B}media/${p}`;

export const person = {
  name: 'Ankit Singh Patel',
  first: 'Ankit',
  role: 'Social media creator & AI video maker',
  location: 'Fatehpur, Uttar Pradesh — ready to relocate',
  email: 'ankitsinghpatel53@gmail.com',
  links: {
    instagram: 'https://www.instagram.com/green_gardee/',
    baniya: 'https://www.youtube.com/@baniya_dimag',
    blank: 'https://www.youtube.com/@BlankCheque-YT',
    applyn: 'https://www.youtube.com/@Applyn_in',
    applynSite: 'https://www.applyn.in/',
    applynStore: 'https://chromewebstore.google.com/detail/pfaheccdbdjnbdmkhdjpfmlbdbmfknhi',
    linkedin: 'https://www.linkedin.com/in/ankitsingh53/',
  },
};

export const reels = [
  { id: 'DcLElyoNRw3', title: 'Cactus pe dragon?! Flower to fruit', plays: '3.7M', likes: '65.9K', hero: true },
  { id: 'DcS2Ub1NGyA', title: 'Passion fruit from one seed', plays: '324.9K', likes: '4.1K' },
  { id: 'DcVRh6yNnwU', title: 'Dragon fruit: from plant to fruit', plays: '324.7K', likes: '2.5K' },
  { id: 'DcF6EPWtkxn', title: 'Dragon fruit, 10-second cut', plays: '43.4K', likes: '197' },
  { id: 'Dc8lYiYNRUd', title: 'Cutting se 100 fal?!', plays: '29K', likes: '379' },
  { id: 'DcncJ7bNFRn', title: 'Star fruit: nature’s star', plays: '12.4K', likes: '89' },
];

export const channels = [
  {
    key: 'baniya',
    name: 'Baniya Dimag',
    tag: 'Hindi business case studies',
    blurb: 'Research, script, AI voiceover, Google Flow visuals, edit, thumbnail and SEO — every video made end to end.',
    url: 'https://www.youtube.com/@baniya_dimag',
    videos: [
      { id: 'KgZRH9xUuo4', title: 'How Bigg Boss Turns Every Fight Into Money', views: '1K views' },
      { id: 'ByABLpyikas', title: 'How 120 Indian Engineers Built the Scorpio From Zero', views: '726 views' },
      { id: 'DGlB86D4dYc', title: 'Why Maruti Is Still the King of India', views: '691 views' },
      { id: 'Z3AvS_4XnCs', title: 'Can You Actually Get Rich Owning a Medical Store?', views: 'New' },
      { id: '2wBcWgVFUvo', title: 'Petrol Pump vs. Reality: Why You Won’t Get Rich', views: 'New' },
    ],
  },
  {
    key: 'blank',
    name: 'Blank Cheque',
    tag: 'Cinematic case-file documentaries',
    blurb: 'Mystery and true-crime case files in a paper-collage look, cut in 4K.',
    url: 'https://www.youtube.com/@BlankCheque-YT',
    videos: [
      { id: 'LS5uyr080kQ', title: '26/11 Mumbai Attack: The Complete Case File' },
      { id: 'JRPAoq-eTCo', title: 'Dyatlov Pass: Why 9 Hikers Left Their Tent at −30°' },
      { id: 'BFuc1mnk_GQ', title: 'Mary Celeste: Why 10 Sailors Left a Floating Ship' },
      { id: 'NgHYQxuwW5c', title: 'The Last Ride — CrimeDoc demo in 4K' },
    ],
  },
  {
    key: 'applyn',
    name: 'ApplyN',
    tag: 'Product videos for my own tools',
    blurb: 'Explainers and tutorials for the software I built with AI.',
    url: 'https://www.youtube.com/@Applyn_in',
    videos: [
      { id: '5F6brJyqeSM', title: 'The Fastest Way to Fill Online Forms (Job, KYC, Admissions)' },
      { id: 'Q6bH-wh8crc', title: 'KrutiAI tutorial' },
    ],
  },
];

export const stats = [
  { value: 4.4, suffix: 'M', label: 'Reel plays on Green Garden in its first month', decimals: 1 },
  { value: 3.7, suffix: 'M', label: 'plays on one reel — dragon fruit, flower to fruit', decimals: 1 },
  { value: 65.9, suffix: 'K', label: 'likes on that single reel', decimals: 1 },
  { value: 4.7, suffix: 'K', label: 'followers, grown from zero', decimals: 1 },
];

export const tools = ['Google Flow', 'Veo', 'ChatGPT', 'Claude', 'Gemini', 'AI voiceover', 'Video editing', 'Canva', 'Thumbnails', 'Scripting', 'YouTube SEO', 'Instagram Reels'];

export const projects = [
  {
    name: 'ApplyN',
    kind: 'Chrome extension + web platform',
    text: 'Fills job, KYC and admission forms in seconds. Built with AI tools and live on the Chrome Web Store.',
    links: [
      { label: 'applyn.in', url: 'https://www.applyn.in/' },
      { label: 'Chrome Web Store', url: 'https://chromewebstore.google.com/detail/pfaheccdbdjnbdmkhdjpfmlbdbmfknhi' },
    ],
    video: '5F6brJyqeSM',
  },
  {
    name: 'KrutiAI',
    kind: 'Windows software',
    text: 'Offline Hindi typing, powered by AI and machine learning. Works without an internet connection.',
    links: [{ label: 'Watch the tutorial', url: 'https://youtu.be/Q6bH-wh8crc' }],
    video: 'Q6bH-wh8crc',
  },
];

// years on a 2016 → 2027 ruler
export const tracks = [
  { lane: 'Create', items: [
    { from: 2026.6, to: 2027, title: 'Green Garden', sub: 'Creator & page manager · Instagram' },
  ] },
  { lane: 'Create', items: [
    { from: 2026.92, to: 2027, title: 'Baniya Dimag', sub: 'YouTube creator' },
  ] },
  { lane: 'Work', items: [
    { from: 2016, to: 2019, title: 'Siddharth Upwan', sub: 'Hotel front desk · Jaunpur' },
    { from: 2020.92, to: 2021.5, title: 'Tech Mahindra', sub: 'Customer care · Noida' },
    { from: 2022, to: 2026.95, title: 'Mining Office Services', sub: 'Self-employed service provider · Fatehpur' },
  ] },
  { lane: 'Learn', items: [
    { from: 2016, to: 2019, title: 'Diploma CSE', sub: 'BTEUP' },
    { from: 2019, to: 2020, title: 'Jetking', sub: 'Network administration' },
    { from: 2024.4, to: 2025.4, title: 'BA', sub: 'University of Allahabad · 2025' },
  ] },
];
