import { T3 } from './lang';

// Saari images src/assets/images/ me hain. Sirf wahan file replace karo (same naam, .jpg).
const A = 'assets/images/';
export const IMG = {
  logo: A + 'logo.png',
  hero: A + 'hero/hero.jpg',
  mataji: A + 'hero/mataji.jpg',
  temple: A + 'temple/temple.jpg',
  about: A + 'about/about.jpg',
  padyatra: A + 'padyatra/padyatra.jpg',
};

export const INFO = {
  phone: '+91 98765 43210',
  email: 'mahalaxmimandal@gmail.com',
  whatsapp: 'https://wa.me/919876543210',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d388.3540554053376!2d72.70523149561285!3d21.09730308420547!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1797506064732!5m2!1sen!2sin',
};

type P3 = [string[], string[], string[]];
export interface EventItem {
  id: string; title: T3; day: number; month: number; year: number; img: string;
  place: T3; time: T3; desc: T3; prog: P3;
}

const TEMPLE: T3 = ['Mahalaxmi Mataji Temple, Dumas', 'महालक्ष्मी माताजी मंदिर, डुमस', 'મહાલક્ષ્મી માતાજી મંદિર, ડુમસ'];

export const EVENTS: EventItem[] = [
  { id: 'salgiri-mahotsav', day: 15, month: 9, year: 2025, img: A + 'events/salgiri-mahotsav.jpg', place: TEMPLE,
    title: ['Mahalaxmi Mataji Salgiri Mahotsav', 'महालक्ष्मी माताजी सालगिरह महोत्सव', 'મહાલક્ષ્મી માતાજી સાલગીરી મહોત્સવ'],
    time: ['6:00 AM onwards', 'सुबह 6:00 बजे से', 'સવારે 6:00 વાગ્યાથી'],
    desc: ['Annual Salgiri celebration of Mahalaxmi Mataji with special abhishek, havan, aarti and mahaprasad for all devotees.',
      'महालक्ष्मी माताजी का वार्षिक सालगिरह उत्सव — विशेष अभिषेक, हवन, आरती और सभी श्रद्धालुओं के लिए महाप्रसाद के साथ।',
      'મહાલક્ષ્મી માતાજીનો વાર્ષિક સાલગીરી ઉત્સવ — વિશેષ અભિષેક, હવન, આરતી અને સર્વ ભક્તો માટે મહાપ્રસાદ સાથે.'],
    prog: [['6:00 AM – Mangla Aarti', '8:00 AM – Abhishek & Pooja', '11:00 AM – Havan', '1:00 PM – Mahaprasad', '7:00 PM – Maha Aarti & Bhajan Sandhya'],
      ['सुबह 6:00 – मंगला आरती', 'सुबह 8:00 – अभिषेक एवं पूजा', 'सुबह 11:00 – हवन', 'दोपहर 1:00 – महाप्रसाद', 'शाम 7:00 – महा आरती एवं भजन संध्या'],
      ['સવારે 6:00 – મંગળા આરતી', 'સવારે 8:00 – અભિષેક અને પૂજા', 'સવારે 11:00 – હવન', 'બપોરે 1:00 – મહાપ્રસાદ', 'સાંજે 7:00 – મહા આરતી અને ભજન સંધ્યા']] },
  { id: 'janmashtami-mahotsav', day: 16, month: 7, year: 2025, img: A + 'events/janmashtami-mahotsav.jpg', place: TEMPLE,
    title: ['Janmashtami Mahotsav', 'जन्माष्टमी महोत्सव', 'જન્માષ્ટમી મહોત્સવ'],
    time: ['8:00 PM onwards', 'रात 8:00 बजे से', 'રાત્રે 8:00 વાગ્યાથી'],
    desc: ['Celebrate the birth of Lord Krishna with bhajans, matki-fod, dahi handi and midnight aarti.',
      'भजन, मटकी फोड़, दही हांडी और मध्यरात्रि आरती के साथ भगवान कृष्ण का जन्मोत्सव मनाएँ।',
      'ભજન, મટકી ફોડ, દહીંહાંડી અને મધ્યરાત્રિ આરતી સાથે ભગવાન કૃષ્ણનો જન્મોત્સવ ઉજવો.'],
    prog: [['8:00 PM – Bhajan Kirtan', '10:00 PM – Krishna Katha', '12:00 AM – Janma Aarti', '12:30 AM – Prasad Vitaran'],
      ['रात 8:00 – भजन कीर्तन', 'रात 10:00 – कृष्ण कथा', 'रात 12:00 – जन्म आरती', 'रात 12:30 – प्रसाद वितरण'],
      ['રાત્રે 8:00 – ભજન કીર્તન', 'રાત્રે 10:00 – કૃષ્ણ કથા', 'રાત્રે 12:00 – જન્મ આરતી', 'રાત્રે 12:30 – પ્રસાદ વિતરણ']] },
  { id: 'ganesh-chaturthi-mahotsav', day: 27, month: 7, year: 2025, img: A + 'events/ganesh-chaturthi-mahotsav.jpg', place: TEMPLE,
    title: ['Ganesh Chaturthi Mahotsav', 'गणेश चतुर्थी महोत्सव', 'ગણેશ ચતુર્થી મહોત્સવ'],
    time: ['7:00 AM onwards', 'सुबह 7:00 बजे से', 'સવારે 7:00 વાગ્યાથી'],
    desc: ['Ten-day Ganesh festival with daily aarti, cultural programs for youth and a grand visarjan procession.',
      'दस दिवसीय गणेश उत्सव — प्रतिदिन आरती, युवाओं के लिए सांस्कृतिक कार्यक्रम और भव्य विसर्जन यात्रा।',
      'દસ દિવસનો ગણેશ ઉત્સવ — દરરોજ આરતી, યુવાનો માટે સાંસ્કૃતિક કાર્યક્રમો અને ભવ્ય વિસર્જન યાત્રા.'],
    prog: [['7:00 AM – Sthapana & Pran Pratishtha', 'Daily 8:00 PM – Aarti', 'Day 5 – Cultural Evening', 'Day 10 – Visarjan Yatra'],
      ['सुबह 7:00 – स्थापना एवं प्राण प्रतिष्ठा', 'प्रतिदिन रात 8:00 – आरती', 'पाँचवाँ दिन – सांस्कृतिक संध्या', 'दसवाँ दिन – विसर्जन यात्रा'],
      ['સવારે 7:00 – સ્થાપના અને પ્રાણ પ્રતિષ્ઠા', 'દરરોજ રાત્રે 8:00 – આરતી', 'પાંચમો દિવસ – સાંસ્કૃતિક સંધ્યા', 'દસમો દિવસ – વિસર્જન યાત્રા']] },
  { id: 'navratri-mahotsav', day: 22, month: 8, year: 2025, img: A + 'events/navratri-mahotsav.jpg', place: TEMPLE,
    title: ['Navratri Mahotsav', 'नवरात्रि महोत्सव', 'નવરાત્રી મહોત્સવ'],
    time: ['8:00 PM onwards', 'रात 8:00 बजे से', 'રાત્રે 8:00 વાગ્યાથી'],
    desc: ['Nine nights of garba and dandiya in front of Maa Mahalaxmi, with aarti and prizes for best costumes.',
      'माँ महालक्ष्मी के सामने नौ रातों तक गरबा और डांडिया — आरती और सर्वश्रेष्ठ वेशभूषा के लिए पुरस्कारों के साथ।',
      'મા મહાલક્ષ્મી સમક્ષ નવ રાત સુધી ગરબા અને દાંડિયા — આરતી અને શ્રેષ્ઠ વેશભૂષા માટે ઇનામો સાથે.'],
    prog: [['8:00 PM – Maa Aarti', '8:30 PM – Garba', '11:00 PM – Prize Distribution', 'Day 9 – Maha Aarti & Havan'],
      ['रात 8:00 – माँ की आरती', 'रात 8:30 – गरबा', 'रात 11:00 – पुरस्कार वितरण', 'नौवाँ दिन – महा आरती एवं हवन'],
      ['રાત્રે 8:00 – મા ની આરતી', 'રાત્રે 8:30 – ગરબા', 'રાત્રે 11:00 – ઇનામ વિતરણ', 'નવમો દિવસ – મહા આરતી અને હવન']] },
  { id: 'dumas-dahanu-padyatra', day: 12, month: 0, year: 2026, img: A + 'events/dumas-dahanu-padyatra.jpg',
    place: ['Dumas, Surat to Dahanu (MH)', 'डुमस, सूरत से दहाणू (महाराष्ट्र)', 'ડુમસ, સુરતથી દહાણુ (મહારાષ્ટ્ર)'],
    title: ['Dumas → Dahanu Padyatra', 'डुमस → दहाणू पदयात्रा', 'ડુમસ → દહાણુ પદયાત્રા'],
    time: ['5:00 AM start', 'सुबह 5:00 बजे प्रारंभ', 'સવારે 5:00 વાગ્યે શરૂઆત'],
    desc: ['Our annual padyatra by foot from Dumas to Dahanu carrying the flag of Maa Mahalaxmi. Food, water and rest stops are arranged on the way.',
      'डुमस से दहाणू तक माँ महालक्ष्मी की ध्वजा के साथ हमारी वार्षिक पैदल यात्रा। रास्ते में भोजन, पानी और विश्राम की व्यवस्था रहती है।',
      'ડુમસથી દહાણુ સુધી મા મહાલક્ષ્મીની ધજા સાથે અમારી વાર્ષિક પદયાત્રા. રસ્તામાં ભોજન, પાણી અને વિશ્રામની વ્યવસ્થા હોય છે.'],
    prog: [['5:00 AM – Pooja & Flag Hoisting', '6:00 AM – Padyatra Start', 'Every 10 km – Water & Rest Point', 'Evening – Night Halt', 'Day 3 – Darshan at Dahanu'],
      ['सुबह 5:00 – पूजा एवं ध्वजारोहण', 'सुबह 6:00 – पदयात्रा प्रारंभ', 'हर 10 किमी – पानी एवं विश्राम स्थल', 'शाम – रात्रि विश्राम', 'तीसरा दिन – दहाणू में दर्शन'],
      ['સવારે 5:00 – પૂજા અને ધ્વજારોહણ', 'સવારે 6:00 – પદયાત્રા પ્રારંભ', 'દર 10 કિમીએ – પાણી અને વિશ્રામ સ્થળ', 'સાંજે – રાત્રિ રોકાણ', 'ત્રીજો દિવસ – દહાણુમાં દર્શન']] },
];

export interface AlbumItem { id: string; title: T3; cover: string; photos: string[]; }
const album = (id: string, title: T3, count = 8): AlbumItem => {
  const photos = Array.from({ length: count }, (_, i) => `${A}gallery/${id}/${i + 1}.jpg`);
  return { id, title, cover: photos[0], photos };
};
export const ALBUMS: AlbumItem[] = [
  album('salgiri-mahotsav', ['Salgiri Mahotsav', 'सालगिरह महोत्सव', 'સાલગીરી મહોત્સવ']),
  album('janmashtami', ['Janmashtami', 'जन्माष्टमी', 'જન્માષ્ટમી']),
  album('ganesh-chaturthi', ['Ganesh Chaturthi', 'गणेश चतुर्थी', 'ગણેશ ચતુર્થી']),
  album('navratri', ['Navratri', 'नवरात्रि', 'નવરાત્રી']),
  album('padyatra', ['Padyatra', 'पदयात्रा', 'પદયાત્રા']),
];

export interface SevaItem { icon: string; title: T3; text: T3; }
export const SEVAS: SevaItem[] = [
  { icon: '🛕', title: ['Temple Service', 'मंदिर सेवा', 'મંદિર સેવા'],
    text: ['Daily pooja arrangements, cleaning, decoration and aarti support.', 'दैनिक पूजा व्यवस्था, सफाई, सजावट और आरती में सहयोग।', 'દૈનિક પૂજા વ્યવસ્થા, સફાઈ, શણગાર અને આરતીમાં સહયોગ.'] },
  { icon: '🤝', title: ['Social Service', 'समाज सेवा', 'સમાજ સેવા'],
    text: ['Blood donation camps, food distribution and help for families in need.', 'रक्तदान शिविर, भोजन वितरण और ज़रूरतमंद परिवारों की सहायता।', 'રક્તદાન કેમ્પ, ભોજન વિતરણ અને જરૂરિયાતમંદ પરિવારોને મદદ.'] },
  { icon: '🎉', title: ['Festivals', 'उत्सव', 'મહોત્સવ'],
    text: ['Planning and running Navratri, Ganesh Chaturthi, Janmashtami and more.', 'नवरात्रि, गणेश चतुर्थी, जन्माष्टमी आदि का आयोजन और संचालन।', 'નવરાત્રી, ગણેશ ચતુર્થી, જન્માષ્ટમી વગેરેનું આયોજન અને સંચાલન.'] },
  { icon: '🚶', title: ['Padyatra', 'पदयात्रा', 'પદયાત્રા'],
    text: ['Route planning, water points, medical help and walking with the group.', 'मार्ग योजना, पानी के स्थल, चिकित्सा सहायता और समूह के साथ पैदल चलना।', 'માર્ગ આયોજન, પાણીના સ્થળો, તબીબી સહાય અને સમૂહ સાથે પગપાળા ચાલવું.'] },
  { icon: '🙏', title: ['Volunteer', 'स्वयंसेवक', 'સ્વયંસેવક'],
    text: ['Give a few hours a week wherever the mandal needs you most.', 'सप्ताह में कुछ घंटे वहाँ दीजिए जहाँ मंडल को आपकी सबसे अधिक आवश्यकता हो।', 'અઠવાડિયામાં થોડા કલાકો ત્યાં આપો જ્યાં મંડળને તમારી સૌથી વધુ જરૂર હોય.'] },
];

export const TEAM: { role: T3; img: string }[] = [
  { role: ['President', 'अध्यक्ष', 'પ્રમુખ'], img: A + 'team/president.jpg' },
  { role: ['Vice President', 'उपाध्यक्ष', 'ઉપપ્રમુખ'], img: A + 'team/vice-president.jpg' },
  { role: ['Secretary', 'सचिव', 'મંત્રી'], img: A + 'team/secretary.jpg' },
  { role: ['Treasurer', 'कोषाध्यक्ष', 'ખજાનચી'], img: A + 'team/treasurer.jpg' },
];

export const QUICK = [
  { icon: '🛕', k: 'q.darshan', link: '/temple' },
  { icon: '📅', k: 'q.events', link: '/events' },
  { icon: '🚶', k: 'q.padyatra', link: '/padyatra' },
  { icon: '🖼️', k: 'q.gallery', link: '/gallery' },
  { icon: '🙏', k: 'q.seva', link: '/seva' },
  { icon: '💬', k: 'q.wa', link: 'wa' },
];
