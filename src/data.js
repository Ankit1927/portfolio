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

// Graphic design. "client" = made for a real business; "concept" = a self-set brief with an invented brand,
// used to practise a full design process (brief, idea, art direction, review, export).
const g = (k, n, ratios, alts) => ratios.map((r, i) => ({ src: `design/${k}-${i + 1}`, r, alt: alts[i] || `${n} ${i + 1}` }));
export const design = {
  intro: 'Posts, statuses, menus and notices built from a written brief: one idea per graphic, as little text as the place allows, photos made in Google Flow and every word set in real type, so prices and Hindi are always right.',
  groups: [
    { key: 'client', name: 'Client work', blurb: 'Made for real local businesses, ready to post and print.' },
    { key: 'concept', name: 'Self-initiated', blurb: 'Self-set briefs with invented brands, to practise the whole process end to end. The brand names and phone numbers are not real.' },
  ],
  projects: [
    { key: 'zaika', group: 'client', title: 'Zaika Junction', kind: 'Restaurant launch pack', idea: 'One offer per post with the dish as the hero, a matching WhatsApp status for each, a menu for WhatsApp and print, Swiggy and Zomato dish photos, and a logo kit.', tags: ['Instagram', 'WhatsApp status', 'Menu', 'Swiggy photos', 'Logo'],
      images: g('zaika', 'Zaika Junction', [0.8, 0.8, 0.8, 0.5625, 0.7066, 1, 1, 1, 1.6], ['Weekend offer: cold drink free', 'Dum Wednesday biryani offer', 'Dal Makhani combo offer', 'Weekend offer as a WhatsApp status', 'Menu for WhatsApp', 'Swiggy photo: chicken dum biryani', 'Swiggy photo: paneer butter masala', 'Swiggy photo: butter naan', 'Logo usage sheet']) },
    { key: 'shiv', group: 'client', title: 'Shiv Health', kind: 'New Year wish · Hindi', idea: 'A doctor’s New Year wish in Devanagari, with the doctor himself as the hero. Two directions: navy and gold, and clinical white.', tags: ['Instagram', 'Hindi type'],
      images: g('shiv', 'Shiv Health', [0.8, 0.8], ['New Year wish, navy and gold', 'New Year wish, white and blue']) },
    { key: 'spartan', group: 'client', title: 'Spartan Fitness', kind: 'Gym notice', idea: 'A New Year timing notice that reads in one glance: the date and “OFF in the evening” first, the party details second.', tags: ['Instagram', 'WhatsApp'],
      images: g('spartan', 'Spartan Fitness', [1, 1], ['Notice, dark gym', 'Notice, Swiss layout with a big 31 DEC']) },
    { key: 'irontemple', group: 'concept', title: 'Iron Temple Gym', kind: 'Makar Sankranti closing notice', idea: 'A holiday notice that reads in one glance: closed on the 14th, open again on the 15th at 6 am. The Sankranti kite carries the date, and a Hindi wish closes it. Made for WhatsApp and as an A4 print for the gym door.', tags: ['WhatsApp', 'A4 print', 'Hindi type'],
      images: g('irontemple', 'Iron Temple Gym', [0.8, 0.8, 0.8, 0.707], ['The kite carries the date', 'A training log: rest day on the 14th', 'Closed, with the kite tied to a barbell', 'A4 print for the gym door']) },
    { key: 'horizon', group: 'concept', title: 'HORIZON', kind: 'Film poster', idea: 'A one-sheet for an imagined road film: a rider looking back at the open road at golden hour, with a classic billing block.', tags: ['Poster', 'Colour grade'],
      images: g('horizon', 'HORIZON', [0.8], ['HORIZON film poster']) },
    { key: 'chaiadda', group: 'concept', title: 'Chai Adda', kind: 'Cold chai launch · four routes', idea: 'How do you sell cold chai in January? Several answers: “masala vahi, chai thandi”, a kettle that has gone cold, the stove switched off, and, drawn entirely in code, a glass wearing a muffler or “ठंडी” written in the frost.', tags: ['Instagram', 'Illustration', 'Photo', 'Hindi type'],
      images: [...g('chaiflow', 'Chai Adda', [0.8, 0.8, 0.8, 0.8], ['“Masala vahi, chai thandi”: photo', '“Is baar ketli thandi hai”: photo', '“Chulha band, chai chalu”: illustration', '“Kadak bhi, thandi bhi”: illustration']),
        ...g('chaiadda', 'Chai Adda', [0.8, 0.8], ['The cold glass wears a muffler', '“ठंडी” written in the frost'])] },
    { key: 'adrak', group: 'concept', title: 'Adrak Adda', kind: 'One offer, three placements', idea: '“Maska hai, jhooth nahi.” The ₹49 price is pressed into the butter. The same offer is recomposed for a feed post, a WhatsApp status and a story ad, in photo and in flat illustration.', tags: ['Feed post', 'WhatsApp status', 'Story ad'],
      images: g('adrak', 'Adrak Adda', [0.8, 0.5625, 0.5625, 0.8, 0.5625, 0.5625], ['Feed post, photo', 'WhatsApp status, photo', 'Story ad, photo', 'Feed post, flat illustration', 'WhatsApp status, flat illustration', 'Story ad, flat illustration']) },
    { key: 'kadak', group: 'concept', title: 'Kadak Kona', kind: 'Morning offer', idea: 'A chai stall at the bus stand: the offer is shown on the bus’s LED destination board, so “₹39 cutting chai + poha” is where the commuter is already looking.', tags: ['Instagram'],
      images: g('kadak', 'Kadak Kona', [0.8], ['₹39 on the bus destination board']) },
    { key: 'gulmohar', group: 'concept', title: 'Gulmohar Mithai', kind: 'Evening offer · Hindi', idea: '“यहाँ टेढ़ी सिर्फ़ जलेबी है।” (Only the jalebi is crooked here.) An honest-price line for a family sweet shop.', tags: ['Instagram', 'Hindi type'],
      images: g('gulmohar', 'Gulmohar Mithai', [0.8], ['Jalebi evening offer']) },
    { key: 'bhola', group: 'concept', title: 'Bhola Chaat Bhandar', kind: 'Evening offer · Hindi', idea: 'Banaras tamatar chaat at sunset: the sun sinks into the dona.', tags: ['Instagram', 'Hindi type'],
      images: g('bhola', 'Bhola Chaat Bhandar', [0.8], ['Tamatar chaat offer']) },
    { key: 'aata', group: 'concept', title: 'Aata & Oven', kind: 'Bakery pre-order series', idea: 'One rule, “order by 8 pm, pick up at 9 am”, told four ways: a blank name tag waiting for you, a loaf split into tonight and tomorrow, a cake and a loaf making an 8, and the dough going to bed.', tags: ['Instagram series'],
      images: g('aata', 'Aata & Oven', [0.8, 0.8, 0.8, 0.8], ['Blank name tag on the pickup shelf', 'Split loaf: 8 pm and 9 am', 'A cake and a loaf make an 8', 'The dough goes to bed']) },
    { key: 'taaza', group: 'concept', title: 'Taaza Ras', kind: 'Opening week', idea: '“Every juice ₹99”: two glasses of juice and their straws make the 99.', tags: ['Instagram'],
      images: g('taaza', 'Taaza Ras', [0.8], ['Opening week post']) },
    { key: 'coldcoffee', group: 'concept', title: 'Cold Coffee', kind: 'Product post', idea: '“The thick kind.” A steel spoon stands upright in the foam, with no words needed to explain it.', tags: ['Instagram'],
      images: g('coldcoffee', 'Cold Coffee', [0.8], ['Spoon standing in thick cold coffee']) },
    { key: 'serum', group: 'concept', title: 'Dewora Kesar Glow', kind: 'Serum launch · post + story', idea: 'A saffron serum for skin that glows without looking glassy. Two lines: “Drop the glass.” and “Glow, not glass.” Each comes as a feed post and a story, with the price, MRP and launch date set in type.', tags: ['Instagram post', 'Story', 'Beauty'],
      images: g('serum', 'Dewora serum', [0.8, 0.5625, 0.8, 0.5625], ['“Drop the glass.” feed post', '“Drop the glass.” story', '“Glow, not glass.” feed post', '“Glow, not glass.” story']) },
    { key: 'sunscreen', group: 'concept', title: 'Dewora Sun Sorbet', kind: 'Performance ads · A/B test', idea: 'A gel sunscreen shown as a sorbet, with two headlines to test against each other (“Hate greasy sunscreen? Same.” and “SPF 50. No white cast.”). Each is sized for the feed, a link ad and a 300×250 display banner. The “No. 1” claim version is held back until there is proof.', tags: ['Meta ads', 'Display ads', 'A/B test'],
      images: g('sunscreen', 'Dewora Sun Sorbet', [1, 1, 1.9108, 1.2], ['Headline A, 1080×1080', 'Headline B, 1080×1080', 'Link ad, 1200×628', 'Display banner, 300×250']) },
    { key: 'brewmitra', group: 'concept', title: 'Brewmitra', kind: 'Recipe carousel · 7 slides', idea: '“Make it tonight. Sip it tomorrow.” A cold brew recipe to save: one step per slide on one grid, and the last slide sells the grind.', tags: ['Instagram carousel'],
      images: g('brewmitra', 'Brewmitra carousel', [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8], ['Slide 1: the hook', 'Slide 2', 'Slide 3', 'Slide 4: cover, fridge, 12 hours', 'Slide 5', 'Slide 6', 'Slide 7: save this, and buy the grind']) },
    { key: 'paisalab', group: 'concept', title: 'Paisa Lab', kind: 'YouTube thumbnails · 3 ideas to test', idea: 'Why is airport chai ₹250? Three different ideas, not three colourways, for YouTube’s Test & Compare: a baggage tag on the cup, ₹15 vs ₹250 side by side, and a cup cut open to show where the money goes.', tags: ['YouTube thumbnail', 'Hindi type'],
      images: g('paisalab', 'Paisa Lab thumbnail', [1.7778, 1.7778, 1.7778], ['Baggage tag on the cup', '₹15 vs ₹250', 'Cut-open cup: किसकी जेब?']) },
  ],
};
