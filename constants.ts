import { Candidate, ThemeMode, AccessibilitySettings } from './types';

export const MOCK_CANDIDATES: Candidate[] = [
  {
    id: '1',
    name: 'Narendra Modi',
    party: 'Bharatiya JSON Party (BJP)',
    description: 'Focuses on "Viksit Bharat", digital infrastructure, economic growth, and national security.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Official_Photograph_of_Prime_Minister_Narendra_Modi_Portrait.png/440px-Official_Photograph_of_Prime_Minister_Narendra_Modi_Portrait.png',
    fullInfo: 'The BJP, founded in 1980, is the world\'s largest political party. Its ideology is rooted in Hindutva and integral humanism. Key focus areas include making India a global manufacturing hub, expanding digital public infrastructure, and the "Sabka Saath, Sabka Vikas" philosophy.'
  },
  {
    id: '2',
    name: 'Rahul Gandhi',
    party: 'Indian National Congress (INC)',
    description: 'Advocates for social justice, "Nyay" (Justice) schemes, and democratic institutional integrity.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Rahul_Gandhi_in_2023.jpg/440px-Rahul_Gandhi_in_2023.jpg',
    fullInfo: 'The INC is India\'s oldest political party, central to the independence movement. Its current platform emphasizes secularism, social welfare, and youth empowerment. The "Nyay" scheme proposes a minimum income guarantee for the bottom 20% of households.'
  },
  {
    id: '3',
    name: 'Arvind Kejriwal',
    party: 'Aam Aadmi Party (AAP)',
    description: 'Focuses on education, public health (Mohalla Clinics), and clean governance.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Arvind_Kejriwal_2022.jpg/440px-Arvind_Kejriwal_2022.jpg',
    fullInfo: 'Born from the 2011 anti-corruption movement, AAP emphasizes the "Delhi Model"—improving government schools, providing free healthcare, and decentralized power. It focuses on the common man\'s basic needs through honest administration.'
  },
  {
    id: '4',
    name: 'Mamata Banerjee',
    party: 'All India Trinamool Congress (TMC)',
    description: 'Focuses on grassroots welfare, women empowerment, and regional identity.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Mamata_Banerjee_July_2022_%28cropped%29.jpg/440px-Mamata_Banerjee_July_2022_%28cropped%29.jpg',
    fullInfo: 'The TMC is built on the philosophy of "Ma, Mati, Manush" (Mother, Soil, People). It has launched successful schemes like Lakshmir Bhandar for women and emphasizes federalism and regional development as core pillars.'
  },
  {
    id: '5',
    name: 'Mayawati',
    party: 'Bahujan Samaj Party (BSP)',
    description: 'Champions the rights of the underprivileged and social transformation for the Bahujan society.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Mayawati_Prabhu_Das.jpg/440px-Mayawati_Prabhu_Das.jpg',
    fullInfo: 'Founded by Kanshi Ram, the BSP represents Dalits, OBCs, and minorities. Mayawati\'s leadership focuses on social engineering to unite different communities for political empowerment and administrative efficiency.'
  },
  {
    id: '6',
    name: 'Akhilesh Yadav',
    party: 'Samajwadi Party (SP)',
    description: 'Focuses on agrarian rights, youth employment, and socialist welfare policies.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Akhilesh_Yadav_at_Samajwadi_Vikas_Rath_Yatra.jpg/440px-Akhilesh_Yadav_at_Samajwadi_Vikas_Rath_Yatra.jpg',
    fullInfo: 'The SP advocates for a socialist society based on the principles of equality. It has a strong focus on rural development, farmer welfare through subsidies, and bridging the digital divide for the underprivileged youth.'
  },
  {
    id: '7',
    name: 'M.K. Stalin',
    party: 'Dravida Munnetra Kazhagam (DMK)',
    description: 'Advocates for Dravidian identity, social justice, and Tamil Nadu\'s industrial growth.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/M_K_Stalin_2021.jpg/440px-M_K_Stalin_2021.jpg',
    fullInfo: 'The DMK is rooted in the Self-Respect Movement. It emphasizes linguistic pride, social equality through reservations, and state autonomy. Its "Dravidian Model" focuses on inclusive development and education.'
  }
];

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी (Hindi)' },
  { code: 'bn', name: 'বাংলা (Bengali)' },
  { code: 'te', name: 'తెలుగు (Telugu)' },
  { code: 'mr', name: 'मराठी (Marathi)' },
  { code: 'ta', name: 'தமிழ் (Tamil)' },
  { code: 'gu', name: 'ગુજરાતી (Gujarati)' },
  { code: 'kn', name: 'ಕನ್ನಡ (Kannada)' },
  { code: 'ml', name: 'മലയാളം (Malayalam)' },
  { code: 'pa', name: 'ਪੰਜਾਬੀ (Punjabi)' }
];

export const DEFAULT_SETTINGS: AccessibilitySettings = {
  fontSize: 1,
  theme: ThemeMode.LIGHT,
  audioGuide: false,
  simplifiedLanguage: false,
  largeTargets: false,
  language: 'en'
};