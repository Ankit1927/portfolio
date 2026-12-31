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
    key: 'selected',
    name: 'Selected work',
    tag: 'Six videos I’d show you first',
    blurb: 'Cinematic case files from Blank Cheque and product videos for my own software. Click any one to watch it here.',
    videos: [
      { id: 'LS5uyr080kQ', title: '26/11 Mumbai Attack: The Complete Case File', views: 'Blank Cheque' },
      { id: 'JRPAoq-eTCo', title: 'Dyatlov Pass: Why 9 Hikers Left Their Tent at −30°', views: 'Blank Cheque' },
      { id: 'BFuc1mnk_GQ', title: 'Mary Celeste: Why 10 Sailors Left a Floating Ship', views: 'Blank Cheque' },
      { id: 'NgHYQxuwW5c', title: 'The Last Ride — CrimeDoc demo in 4K', views: 'Blank Cheque' },
      { id: '5F6brJyqeSM', title: 'The Fastest Way to Fill Online Forms (Job, KYC, Admissions)', views: 'ApplyN' },
      { id: 'Q6bH-wh8crc', title: 'KrutiAI tutorial', views: 'ApplyN' },
    ],
  },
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

export const about = {
  lines: [
    'Ten years of my working life were about people.',
    'A hotel front desk in Jaunpur. Customer care at Tech Mahindra in Noida. Then four years running my own service desk in Fatehpur, getting customers their sand storage, soil mining and brick kiln permissions online, form after form, until approval.',
    'That desk showed me two things: the same details get typed again and again, and Hindi typing is still painful. So I used AI to build the tools I wished I had, ApplyN and KrutiAI.',
    'Then I pointed the same AI tools at storytelling. Green Garden on Instagram reached 4.4M plays with its first six reels. Baniya Dimag on YouTube published 13 videos in its first two weeks.',
  ],
  facts: [
    ['Based in', 'Fatehpur, Uttar Pradesh'],
    ['Open to', 'Indore and relocation'],
    ['Available', 'Immediately'],
    ['Speaks', 'Hindi (native), English'],
  ],
  offer: [
    { k: 'Make', v: 'Instagram reels, YouTube Shorts, long-form explainers, AI visuals, voiceover, edit, motion graphics, thumbnails.' },
    { k: 'Grow', v: 'Trend research, hooks, captions and hashtags, content calendar, YouTube SEO, reading YouTube Studio and vidIQ.' },
    { k: 'Build', v: 'Small AI-built tools when the work needs one, like the two below, made without a coding background.' },
  ],
};

export const method = [
  { n: '01', t: 'Find the story', d: 'Trend research in vidIQ and on Instagram, then ChatGPT and Gemini to test which angle people actually search for.', tools: 'vidIQ · ChatGPT · Gemini' },
  { n: '02', t: 'Write the hook first', d: 'The first second decides everything. Scripts in Hinglish, written in Devanagari so the voice reads them naturally.', tools: 'Claude · ChatGPT' },
  { n: '03', t: 'Make the pictures', d: 'Every shot generated and art-directed in Google Flow with Veo: one look per video, kept consistent from frame one.', tools: 'Google Flow · Veo' },
  { n: '04', t: 'Give it a voice', d: 'AI voiceover tuned line by line, with pauses where the viewer needs to breathe.', tools: 'AI voiceover' },
  { n: '05', t: 'Cut to the voice', d: 'Edit, motion graphics and sound that build and release tension in every chapter. Nothing on screen the voice does not need.', tools: 'Edit · Motion · Sound' },
  { n: '06', t: 'Package and learn', d: 'Thumbnail, title, description and tags, then the numbers in YouTube Studio decide the next topic.', tools: 'Canva · YouTube Studio · SEO' },
];

export const cases = {
  applyn: {
    id: 'applyn',
    name: 'ApplyN',
    kind: 'Chrome extension + web platform',
    tagline: 'Save details once. Fill any form in seconds.',
    video: '5F6brJyqeSM',
    links: [
      { label: 'applyn.in', url: 'https://www.applyn.in/' },
      { label: 'Chrome Web Store', url: 'https://chromewebstore.google.com/detail/pfaheccdbdjnbdmkhdjpfmlbdbmfknhi' },
    ],
    phases: [
      { k: 'The problem', h: 'The same form, typed a hundred times.', p: 'In cyber cafes and CSC centres one operator types the same name, father’s name, date of birth and address into job, KYC and admission portals for customer after customer. Photos and signatures get resized by hand, and a single typo can cost someone their application.' },
      { k: 'The fix', h: 'Save a customer once. Fill in one click.', p: 'ApplyN lives in the Chrome side panel. Pick a customer from a saved list or a Google Sheet and it fills every box on the page: text, dropdowns and dates. New portal? Press Scan once and it remembers the fields.' },
      { k: 'The rules', h: 'It types. You stay in charge.', p: 'ApplyN never bypasses a CAPTCHA or an OTP: the operator types those and checks the form before submitting. Customer data stays in the operator’s own browser unless they turn sharing on.' },
      { k: 'What it became', h: 'A real product, live and paid.', p: 'Live on the Chrome Web Store, with free photo, signature and PDF tools that run in the browser, a free plan, and paid plans through Razorpay. I shaped the idea, the screens, the copy and the tutorial videos with AI tools.' },
    ],
    facts: [['10', 'free forms a day'], ['₹349', 'Essential / month'], ['₹499', 'Pro / month'], ['0', 'CAPTCHAs bypassed']],
  },
  krutiai: {
    id: 'krutiai',
    name: 'KrutiAI',
    kind: 'Windows software · AI + machine learning',
    tagline: 'Type Kruti Dev in Word without learning the keyboard.',
    video: 'Q6bH-wh8crc',
    links: [
      { label: 'KrutiAI page', url: 'https://www.applyn.in/krutiai' },
      { label: 'Watch the tutorial', url: 'https://youtu.be/Q6bH-wh8crc' },
    ],
    phases: [
      { k: 'The problem', h: 'Offices still run on Kruti Dev.', p: 'Many office and court files in Hindi are still made in the Kruti Dev font. Typing it means learning the old Remington typewriter keys, or Alt codes for joined letters. Google and Windows phonetic tools only write Unicode, so the office files break.' },
      { k: 'The fix', h: 'Type it the way it sounds.', p: 'Type “karyalay” in English letters, press Space, and Word gets कार्यालय in real Kruti Dev, right where you are typing. Ctrl+Alt+H turns it on. Mangal (Unicode) is one click away.' },
      { k: 'The AI part', h: 'It learns your office words.', p: 'A small box suggests up to five words, including the next one. Names and phrases you use often come up sooner, and you can train it from your own Word files. Suggestions are worked out on the PC itself, so it works offline.' },
      { k: 'The proof', h: 'Tested on real government text.', p: 'A simulated typist ran 3,032 Hindi words from press releases, a court judgment and the Constitution through a fresh copy: 99.4% came out right, with 46% fewer key presses than typing every letter.' },
    ],
    facts: [['99.4%', 'words right'], ['46%', 'fewer key presses'], ['3,032', 'test words'], ['15', 'day free trial']],
  },
};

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
