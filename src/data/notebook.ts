export interface CuratedShelfItem {
  id: string;
  code: string;
  title: string;
  author: string;
  categoryId: string;
  categoryEn: string;
  spineColor: string;
  spineInk: string;
  noteId: string;
  noteEn: string;
}

export const MANIFESTO_PARAGRAPHS = {
  id: [
    'Sebagian besar perangkat lunak hari ini dibangun agar cukup "berfungsi" — cepat selesai, seragam, dan segera terlupakan lima detik setelah tab ditutup. Padahal layar adalah ruang tempat kita menghabiskan separuh waktu terjaga.',
    'Bagi saya, rekayasa frontend yang baik tidak berhenti pada arsitektur bersih atau skor performa hijau. Ia hidup di persimpangan antara logika sistem, fisika gerak yang jujur, tipografi yang tenang, dan rasa ingin tahu untuk terus bertanya: bagaimana jika interaksi sekecil ini dibuat terasa luar biasa?',
    'CURIO // DHABY lahir di Bandung sebagai ruang bermain sekaligus bukti keyakinan itu — tempat ide tentang jaringan data, persepsi optik, bahasa mesin, dan estetika cetak bertemu dalam satu artefak web yang layak disentuh.',
  ],
  en: [
    'Most software today is built merely to "ship" — functional, interchangeable, and forgotten five seconds after the tab closes. Yet these glowing rectangles are the rooms where we spend half our waking lives.',
    'Great frontend craft does not end at clean architecture or green Lighthouse scores. It lives at the intersection of systems thinking, honest motion physics, calm typography, and the restless curiosity to ask: what if even this tiny interaction felt extraordinary?',
    'CURIO // DHABY was built in Bandung as both a playground and a thesis — a quiet cabinet where ideas about data graphs, color optics, machine language, and print editorial craft converge into software worth touching.',
  ],
};

export const CURATED_SHELF: CuratedShelfItem[] = [
  {
    id: 'ciechanowski',
    code: 'REF.01',
    title: 'Mechanical Watch & Explorable Explanations',
    author: 'Bartosz Ciechanowski',
    categoryId: 'Visual Explainer',
    categoryEn: 'Visual Explainer',
    spineColor: '#222428',
    spineInk: '#F5F2EB',
    noteId:
      'Standar emas tentang bagaimana esai interaktif bisa membuat mekanika paling rumit sekalipun terasa terang benderang hanya lewat satu slider yang tepat.',
    noteEn:
      'The gold standard for how interactive essays make intricate mechanics effortless to grasp through one perfectly chosen tactile control.',
  },
  {
    id: 'rauno',
    code: 'REF.02',
    title: 'Web Interface Guidelines & Craft',
    author: 'Rauno Freiberg',
    categoryId: 'Design Engineering',
    categoryEn: 'Design Engineering',
    spineColor: '#E89D5A',
    spineInk: '#161513',
    noteId:
      'Mengingatkan bahwa kehalusan mikro-interaksi bukan aksesori dekoratif — melainkan bahasa diam yang membuat pengguna merasa dihargai.',
    noteEn:
      'A lasting reminder that tactile micro-interactions are not ornament — they are the quiet language that makes software feel respectful.',
  },
  {
    id: 'muller-brockmann',
    code: 'REF.03',
    title: 'Grid Systems in Graphic Design',
    author: 'Josef Müller-Brockmann',
    categoryId: 'Tipografi & Grid',
    categoryEn: 'Typography & Grid',
    spineColor: '#EAE4D7',
    spineInk: '#161513',
    noteId:
      'Disiplin ritme, proporsi matematis, dan keberanian menjaga ruang kosong — fondasi yang tetap relevan dari poster cetak 1960-an hingga layar retina 2026.',
    noteEn:
      'Rhythmic discipline, mathematical proportion, and the courage to leave empty space — enduring from 1960s Swiss posters to modern high-DPI screens.',
  },
  {
    id: 'hara',
    code: 'REF.04',
    title: 'Designing Design & Haptic Materiality',
    author: 'Kenya Hara',
    categoryId: 'Filosofi Material',
    categoryEn: 'Material Philosophy',
    spineColor: '#9BB8A6',
    spineInk: '#161513',
    noteId:
      'Konsep "emptiness" sebagai wadah yang mengundang imajinasi pengunjung. Sumber inspirasi utama nuansa kertas Washi dan ketenangan galeri di situs ini.',
    noteEn:
      'Emptiness as an active vessel inviting the viewer’s imagination. The direct inspiration behind the Washi paper atmosphere and calm pacing here.',
  },
  {
    id: 'pudding',
    code: 'REF.05',
    title: 'Visual Essays & Data Journalism',
    author: 'The Pudding',
    categoryId: 'Jurnalisme Data',
    categoryEn: 'Data Journalism',
    spineColor: '#D94B38',
    spineInk: '#F5F2EB',
    noteId:
      'Membuktikan bahwa rasa ingin tahu ("cari tau") bisa diolah menjadi penceritaan visual yang cerdas, hangat, sekaligus sangat menghibur.',
    noteEn:
      'Proof that intellectual curiosity can become visual storytelling that is rigorous, warm, and genuinely delightful to explore.',
  },
  {
    id: 'bandung-modernism',
    code: 'REF.06',
    title: 'Tropical Modernism of North Bandung',
    author: 'Arsitektur Priangan',
    categoryId: 'Arsitektur & Ruang',
    categoryEn: 'Architecture & Space',
    spineColor: '#2F332F',
    spineInk: '#F5F2EB',
    noteId:
      'Perpaduan beton ekspos, bayangan kisi kayu, dan kabut pegunungan 768 mdpl. Mengajarkan bahwa ruang digital pun butuh ventilasi dan suhu cahaya.',
    noteEn:
      'Board-formed concrete, timber louver shadows, and highland mist at 768m elevation. Proof that digital spaces need ventilation and light temperature too.',
  },
];

export const PERSONAL_LINKS = [
  {
    label: 'abysoft.my.id',
    roleId: 'Engineering & Client Portfolio',
    roleEn: 'Engineering & Client Portfolio',
    href: 'https://abysoft.my.id',
    primary: true,
  },
  {
    label: 'GitHub',
    roleId: 'Kode & Eksperimen',
    roleEn: 'Code & Experiments',
    href: 'https://github.com/dhabyap',
    primary: false,
  },
  {
    label: 'LinkedIn',
    roleId: 'Profil Profesional',
    roleEn: 'Professional Profile',
    href: 'https://linkedin.com/in/dhaby-anggika-putra',
    primary: false,
  },
];
