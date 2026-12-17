import { Injectable, computed, signal } from '@angular/core';

export type Lang = 'en' | 'hi' | 'gu';
/** [English, Hindi, Gujarati] */
export type T3 = [string, string, string];
const ORDER: Lang[] = ['en', 'hi', 'gu'];

const MONTHS: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  hi: ['जन', 'फ़र', 'मार्च', 'अप्रै', 'मई', 'जून', 'जुल', 'अग', 'सित', 'अक्टू', 'नव', 'दिस'],
  gu: ['જાન્યુ', 'ફેબ્રુ', 'માર્ચ', 'એપ્રિલ', 'મે', 'જૂન', 'જુલાઈ', 'ઑગસ્ટ', 'સપ્ટે', 'ઑક્ટો', 'નવે', 'ડિસે'],
};

/** All website texts: key -> [English, Hindi, Gujarati] */
const D: Record<string, T3> = {
  // header / nav
  'nav.home': ['Home', 'होम', 'હોમ'],
  'nav.temple': ['Temple', 'मंदिर', 'મંદિર'],
  'nav.about': ['About Us', 'हमारे बारे में', 'અમારા વિશે'],
  'nav.events': ['Events', 'कार्यक्रम', 'કાર્યક્રમો'],
  'nav.gallery': ['Gallery', 'गैलरी', 'ગેલેરી'],
  'nav.padyatra': ['Padyatra', 'पदयात्रा', 'પદયાત્રા'],
  'nav.seva': ['Seva', 'सेवा', 'સેવા'],
  'nav.contact': ['Contact', 'संपर्क', 'સંપર્ક'],
  // ticker + hero
  'tk.bless': ['|| With the blessings of Shri Mahalaxmi Mataji ||', '|| श्री महालक्ष्मी माताजी के आशीर्वाद से ||', '|| શ્રી મહાલક્ષ્મી માતાજીના આશીર્વાદ સાથે ||'],
  'hero.jay': ['Jay', 'जय', 'જય'],
  'hero.title': ['Mahalaxmi Mataji', 'महालक्ष्मी माताजी', 'મહાલક્ષ્મી માતાજી'],
  'hero.line': ['May Maa Mahalaxmi’s blessings always remain with you all…', 'आप सब पर महालक्ष्मी माताजी की कृपा सदैव बनी रहे…', 'આપ સર્વે પર મહાલક્ષ્મી માતાજીની કૃપા સદાય બની રહે…'],
  'temple.name': ['Mahalaxmi Mataji Temple', 'महालक्ष्मी माताजी मंदिर', 'મહાલક્ષ્મી માતાજી મંદિર'],
  'loc': ['Dumas, Surat', 'डुमस, सूरत', 'ડુમસ, સુરત'],
  'motto': ['Faith | Seva | Culture', 'श्रद्धा | सेवा | संस्कृति', 'શ્રદ્ધા | સેવા | સંસ્કૃતિ'],
  // quick links
  'q.darshan': ['Darshan', 'दर्शन', 'દર્શન'],
  'q.events': ['Upcoming Events', 'आगामी कार्यक्रम', 'આગામી કાર્યક્રમો'],
  'q.padyatra': ['Padyatra', 'पदयात्रा', 'પદયાત્રા'],
  'q.gallery': ['Gallery', 'फोटो गैलरी', 'ફોટો ગેલેરી'],
  'q.seva': ['Seva', 'सेवा', 'સેવા'],
  'q.wa': ['WhatsApp Updates', 'व्हाट्सऐप अपडेट', 'વોટ્સએપ અપડેટ્સ'],
  // stats
  'st.years': ['Years of Seva', 'वर्षों की सेवा', 'વર્ષોની સેવા'],
  'st.vol': ['Volunteers', 'स्वयंसेवक', 'સ્વયંસેવકો'],
  'st.events': ['Events Organised', 'आयोजित कार्यक्रम', 'આયોજિત કાર્યક્રમો'],
  'st.dev': ['Devotees Served', 'श्रद्धालुओं की सेवा', 'ભક્તોની સેવા'],
  // sections + buttons
  'sec.events': ['Upcoming Events', 'आगामी कार्यक्रम', 'આગામી કાર્યક્રમો'],
  'sec.about': ['About Our Mandal & Temple', 'हमारे मंडल और मंदिर के बारे में', 'અમારા મંડળ અને મંદિર વિશે'],
  'sec.gallery': ['Our Gallery', 'हमारी झलक', 'અમારી ઝલક'],
  'btn.viewAll': ['View All Events', 'सभी कार्यक्रम देखें', 'બધા કાર્યક્રમો જુઓ'],
  'btn.details': ['View Details', 'विवरण देखें', 'વિગતો જુઓ'],
  'btn.more': ['Know More About Us', 'हमारे बारे में जानें', 'અમારા વિશે વધુ જાણો'],
  'btn.gallery': ['View All Gallery', 'पूरी गैलरी देखें', 'આખી ગેલેરી જુઓ'],
  'btn.join': ['Join Now', 'अभी जुड़ें', 'હમણાં જોડાઓ'],
  'about.p1': ['Mahalaxmi Yuvak Mandal, Dumas, Surat is a devoted group of young volunteers working for the social, cultural and spiritual upliftment of the community. Our temple of Mahalaxmi Mataji is a place of faith, peace and positivity. We organize various religious festivals and service activities throughout the year.',
    'महालक्ष्मी युवक मंडल, डुमस, सूरत युवा स्वयंसेवकों का एक समर्पित समूह है, जो समाज के सामाजिक, सांस्कृतिक और आध्यात्मिक उत्थान के लिए कार्य करता है। हमारा महालक्ष्मी माताजी का मंदिर आस्था, शांति और सकारात्मकता का स्थान है। हम पूरे वर्ष विभिन्न धार्मिक उत्सव और सेवा कार्य आयोजित करते हैं।',
    'મહાલક્ષ્મી યુવક મંડળ, ડુમસ, સુરત એ સમર્પિત યુવા સ્વયંસેવકોનું જૂથ છે, જે સમાજના સામાજિક, સાંસ્કૃતિક અને આધ્યાત્મિક ઉત્થાન માટે કાર્ય કરે છે. અમારું મહાલક્ષ્મી માતાજીનું મંદિર શ્રદ્ધા, શાંતિ અને સકારાત્મકતાનું સ્થાન છે. અમે આખા વર્ષ દરમિયાન વિવિધ ધાર્મિક તહેવારો અને સેવા કાર્યો યોજીએ છીએ.'],
  'seva.title': ['Let’s Do Seva Together', 'आइए साथ मिलकर सेवा करें', 'ચાલો સાથે મળીને સેવા કરીએ'],
  'seva.sub': ['Join Our Mandal | Be a Volunteer | Serve the Society', 'हमारे मंडल से जुड़ें | स्वयंसेवक बनें | समाज की सेवा करें', 'અમારા મંડળ સાથે જોડાઓ | સ્વયંસેવક બનો | સમાજની સેવા કરો'],
  // page titles
  'p.gallery': ['Photo Gallery', 'फोटो गैलरी', 'ફોટો ગેલેરી'],
  'p.padyatra': ['Dumas → Dahanu Padyatra', 'डुमस → दहाणू पदयात्रा', 'ડુમસ → દહાણુ પદયાત્રા'],
  'p.seva': ['Seva', 'सेवा', 'સેવા'],
  'p.contact': ['Contact Us', 'संपर्क करें', 'સંપર્ક કરો'],
  'p.privacy': ['Privacy Policy', 'गोपनीयता नीति', 'ગોપનીયતા નીતિ'],
  // events / event details
  'ev.all': ['All', 'सभी', 'બધા'],
  'ev.none': ['No events found.', 'कोई कार्यक्रम नहीं मिला।', 'કોઈ કાર્યક્રમ મળ્યો નથી.'],
  'ed.about': ['About this event', 'इस कार्यक्रम के बारे में', 'આ કાર્યક્રમ વિશે'],
  'ed.prog': ['Program schedule', 'कार्यक्रम की रूपरेखा', 'કાર્યક્રમની રૂપરેખા'],
  'ed.details': ['Event details', 'कार्यक्रम विवरण', 'કાર્યક્રમની વિગતો'],
  'ed.date': ['Date', 'तारीख', 'તારીખ'],
  'ed.time': ['Time', 'समय', 'સમય'],
  'ed.venue': ['Venue', 'स्थान', 'સ્થળ'],
  'ed.share': ['Share on WhatsApp', 'व्हाट्सऐप पर शेयर करें', 'વોટ્સએપ પર શેર કરો'],
  'ed.back': ['Back to events', 'कार्यक्रमों पर वापस', 'કાર્યક્રમો પર પાછા'],
  'ed.more': ['More events', 'और कार्यक्रम', 'વધુ કાર્યક્રમો'],
  'ed.nf': ['Event not found', 'कार्यक्रम नहीं मिला', 'કાર્યક્રમ મળ્યો નથી'],
  'ed.nfp': ['This event does not exist.', 'यह कार्यक्रम उपलब्ध नहीं है।', 'આ કાર્યક્રમ ઉપલબ્ધ નથી.'],
  // gallery
  'g.photos': ['photos', 'फोटो', 'ફોટા'],
  'g.all': ['← All albums', '← सभी एल्बम', '← બધા આલ્બમ'],
  'g.nf': ['Album not found', 'एल्बम नहीं मिला', 'આલ્બમ મળ્યો નથી'],
  'g.back': ['Back to gallery', 'गैलरी पर वापस', 'ગેલેરી પર પાછા'],
  // temple
  't.h': ['Darshan & Aarti timings', 'दर्शन एवं आरती का समय', 'દર્શન અને આરતીનો સમય'],
  't.mangla': ['Mangla Aarti', 'मंगला आरती', 'મંગળા આરતી'],
  't.dm': ['Darshan (Morning)', 'दर्शन (सुबह)', 'દર્શન (સવારે)'],
  't.de': ['Darshan (Evening)', 'दर्शन (शाम)', 'દર્શન (સાંજે)'],
  't.sa': ['Sandhya Aarti', 'संध्या आरती', 'સંધ્યા આરતી'],
  't.v1': ['6:00 AM', 'सुबह 6:00', 'સવારે 6:00'],
  't.v2': ['6:30 AM – 12:00 PM', 'सुबह 6:30 – दोपहर 12:00', 'સવારે 6:30 – બપોરે 12:00'],
  't.v3': ['4:00 PM – 9:00 PM', 'शाम 4:00 – रात 9:00', 'સાંજે 4:00 – રાત્રે 9:00'],
  't.v4': ['7:00 PM', 'शाम 7:00', 'સાંજે 7:00'],
  't.visit': ['Visit the temple', 'मंदिर आइए', 'મંદિરની મુલાકાત લો'],
  't.visitp': ['Mahalaxmi Mataji Temple, Dumas, Surat, Gujarat. Please keep the premises clean and maintain silence inside the sanctum.',
    'महालक्ष्मी माताजी मंदिर, डुमस, सूरत, गुजरात। कृपया परिसर को स्वच्छ रखें और गर्भगृह में शांति बनाए रखें।',
    'મહાલક્ષ્મી માતાજી મંદિર, ડુમસ, સુરત, ગુજરાત. કૃપા કરી પરિસર સ્વચ્છ રાખો અને ગર્ભગૃહમાં શાંતિ જાળવો.'],
  't.get': ['Get in touch →', 'संपर्क करें →', 'સંપર્ક કરો →'],
  // about
  'about.who': ['Who we are', 'हम कौन हैं', 'અમે કોણ છીએ'],
  'about.p2': ['Our temple of Mahalaxmi Mataji is a place of faith, peace and positivity. We organize religious festivals, the Dumas–Dahanu padyatra and many service activities throughout the year.',
    'हमारा महालक्ष्मी माताजी का मंदिर आस्था, शांति और सकारात्मकता का स्थान है। हम पूरे वर्ष धार्मिक उत्सव, डुमस–दहाणू पदयात्रा और अनेक सेवा कार्य आयोजित करते हैं।',
    'અમારું મહાલક્ષ્મી માતાજીનું મંદિર શ્રદ્ધા, શાંતિ અને સકારાત્મકતાનું સ્થાન છે. અમે આખા વર્ષ દરમિયાન ધાર્મિક તહેવારો, ડુમસ–દહાણુ પદયાત્રા અને અનેક સેવા કાર્યો યોજીએ છીએ.'],
  'about.events': ['See our events →', 'हमारे कार्यक्रम देखें →', 'અમારા કાર્યક્રમો જુઓ →'],
  'about.do': ['What we do', 'हम क्या करते हैं', 'અમે શું કરીએ છીએ'],
  'about.team': ['Our team', 'हमारी टीम', 'અમારી ટીમ'],
  'team.name': ['Name Surname', 'नाम उपनाम', 'નામ અટક'],
  // padyatra
  'pd.h': ['Walk with Maa Mahalaxmi', 'माँ महालक्ष्मी के साथ चलें', 'મા મહાલક્ષ્મી સાથે ચાલો'],
  'pd.p': ['Every year devotees from Dumas walk from Surat to Dahanu, Maharashtra, carrying the flag of Maa Mahalaxmi. Food, water, medical help and rest points are arranged all along the route.',
    'हर वर्ष डुमस के श्रद्धालु माँ महालक्ष्मी की ध्वजा लेकर सूरत से दहाणू (महाराष्ट्र) तक पैदल यात्रा करते हैं। पूरे मार्ग में भोजन, पानी, चिकित्सा सहायता और विश्राम स्थलों की व्यवस्था रहती है।',
    'દર વર્ષે ડુમસના ભક્તો મા મહાલક્ષ્મીની ધજા લઈને સુરતથી દહાણુ (મહારાષ્ટ્ર) સુધી પગપાળા યાત્રા કરે છે. સમગ્ર માર્ગ પર ભોજન, પાણી, તબીબી સહાય અને વિશ્રામ સ્થળોની વ્યવસ્થા હોય છે.'],
  'pd.next': ['Next yatra', 'अगली यात्रा', 'આગામી યાત્રા'],
  'pd.dist': ['Distance', 'दूरी', 'અંતર'],
  'pd.dur': ['Duration', 'अवधि', 'સમયગાળો'],
  'pd.distv': ['~250 km', '~250 किमी', '~250 કિમી'],
  'pd.durv': ['3 days', '3 दिन', '3 દિવસ'],
  'pd.view': ['View event details →', 'कार्यक्रम विवरण देखें →', 'કાર્યક્રમની વિગતો જુઓ →'],
  'pd.route': ['Route plan', 'मार्ग योजना', 'માર્ગ આયોજન'],
  'pd.photos': ['Padyatra photos', 'पदयात्रा की तस्वीरें', 'પદયાત્રાના ફોટા'],
  // seva page
  'sv.how': ['How you can take part', 'आप कैसे जुड़ सकते हैं', 'તમે કેવી રીતે જોડાઈ શકો'],
  'sv.s1t': ['Visit the temple', 'मंदिर आइए', 'મંદિરની મુલાકાત લો'],
  'sv.s1p': ['Come for darshan and aarti and meet the mandal members.', 'दर्शन और आरती के लिए आइए और मंडल के सदस्यों से मिलिए।', 'દર્શન અને આરતી માટે આવો અને મંડળના સભ્યોને મળો.'],
  'sv.s2t': ['Choose your seva', 'अपनी सेवा चुनिए', 'તમારી સેવા પસંદ કરો'],
  'sv.s2p': ['Temple, festivals, padyatra or social service – pick what fits you.', 'मंदिर, उत्सव, पदयात्रा या समाज सेवा – जो आपको उचित लगे वह चुनिए।', 'મંદિર, તહેવાર, પદયાત્રા કે સમાજ સેવા – જે તમને અનુકૂળ હોય તે પસંદ કરો.'],
  'sv.s3t': ['Serve with us', 'हमारे साथ सेवा कीजिए', 'અમારી સાથે સેવા કરો'],
  'sv.s3p': ['Give a few hours and become part of the Mahalaxmi family.', 'कुछ घंटे दीजिए और महालक्ष्मी परिवार का हिस्सा बन जाइए।', 'થોડા કલાકો આપો અને મહાલક્ષ્મી પરિવારનો ભાગ બનો.'],
  'sv.q': ['“Seva is the highest form of devotion.”', '“सेवा ही सबसे बड़ी भक्ति है।”', '“સેવા એ જ સર્વોચ્ચ ભક્તિ છે.”'],
  'sv.cta': ['Contact us to join →', 'जुड़ने के लिए संपर्क करें →', 'જોડાવા માટે સંપર્ક કરો →'],
  // contact
  'c.get': ['Get in touch', 'हमसे जुड़िए', 'અમારો સંપર્ક કરો'],
  'c.addr': ['Address', 'पता', 'સરનામું'],
  'c.addrv': ['Dumas, Surat, Gujarat', 'डुमस, सूरत, गुजरात', 'ડુમસ, સુરત, ગુજરાત'],
  'c.phone': ['Phone', 'फ़ोन', 'ફોન'],
  'c.email': ['Email', 'ईमेल', 'ઇમેઇલ'],
  'c.hours': ['Temple & office hours', 'मंदिर एवं कार्यालय का समय', 'મંદિર અને કાર્યાલયનો સમય'],
  'c.h1': ['Temple Darshan', 'मंदिर दर्शन', 'મંદિર દર્શન'],
  'c.h1v': ['6:30 AM – 12:00 PM, 4:00 PM – 9:00 PM', 'सुबह 6:30 – दोपहर 12:00, शाम 4:00 – रात 9:00', 'સવારે 6:30 – બપોરે 12:00, સાંજે 4:00 – રાત્રે 9:00'],
  'c.h2': ['Mandal Office', 'मंडल कार्यालय', 'મંડળ કાર્યાલય'],
  'c.h2v': ['5:00 PM – 8:00 PM (Mon – Sat)', 'शाम 5:00 – 8:00 (सोम – शनि)', 'સાંજે 5:00 – 8:00 (સોમ – શનિ)'],
  'c.join': ['How to join the mandal', 'मंडल से कैसे जुड़ें', 'મંડળ સાથે કેવી રીતે જોડાવું'],
  'c.j1': ['Call or WhatsApp us', 'हमें कॉल या व्हाट्सऐप करें', 'અમને કૉલ અથવા વોટ્સએપ કરો'],
  'c.j2': ['Visit the temple office in the evening', 'शाम को मंदिर कार्यालय आइए', 'સાંજે મંદિર કાર્યાલયની મુલાકાત લો'],
  'c.j3': ['Start your seva with the team', 'टीम के साथ अपनी सेवा शुरू कीजिए', 'ટીમ સાથે તમારી સેવા શરૂ કરો'],
  'c.map': ['Find us on the map', 'नक्शे पर हमें खोजें', 'નકશા પર અમને શોધો'],
  'c.call': ['Call now', 'अभी कॉल करें', 'હમણાં કૉલ કરો'],
  // privacy
  'pv.p0': ['This is a sample privacy policy for the Mahalaxmi Yuvak Mandal website. Replace it with your final text.', 'यह महालक्ष्मी युवक मंडल वेबसाइट की एक नमूना गोपनीयता नीति है। इसे अपने अंतिम पाठ से बदल दें।', 'આ મહાલક્ષ્મી યુવક મંડળ વેબસાઇટની નમૂના ગોપનીયતા નીતિ છે. તેને તમારા અંતિમ લખાણથી બદલો.'],
  'pv.h1': ['Information we collect', 'हम कौन सी जानकारी लेते हैं', 'અમે કઈ માહિતી એકત્ર કરીએ છીએ'],
  'pv.p1': ['This website does not collect any personal information through forms.', 'यह वेबसाइट फॉर्म के माध्यम से कोई व्यक्तिगत जानकारी एकत्र नहीं करती।', 'આ વેબસાઇટ ફોર્મ દ્વારા કોઈ અંગત માહિતી એકત્ર કરતી નથી.'],
  'pv.h2': ['How we use it', 'हम इसका उपयोग कैसे करते हैं', 'અમે તેનો ઉપયોગ કેવી રીતે કરીએ છીએ'],
  'pv.p2': ['If you contact us by phone, email or WhatsApp, we use your details only to reply to you and to share mandal event updates. We never sell or share your details.', 'यदि आप फ़ोन, ईमेल या व्हाट्सऐप से संपर्क करते हैं, तो हम आपकी जानकारी का उपयोग केवल उत्तर देने और मंडल के कार्यक्रमों की सूचना भेजने के लिए करते हैं। हम आपकी जानकारी कभी बेचते या साझा नहीं करते।', 'જો તમે ફોન, ઇમેઇલ અથવા વોટ્સએપથી સંપર્ક કરો, તો અમે તમારી માહિતીનો ઉપયોગ ફક્ત જવાબ આપવા અને મંડળના કાર્યક્રમોની જાણ કરવા માટે કરીએ છીએ. અમે તમારી માહિતી ક્યારેય વેચતા કે શેર કરતા નથી.'],
  'pv.h3': ['Contact', 'संपर्क', 'સંપર્ક'],
  'pv.p3': ['For any question about your data, please use the Contact page.', 'अपनी जानकारी से जुड़े किसी भी प्रश्न के लिए कृपया संपर्क पृष्ठ का उपयोग करें।', 'તમારી માહિતી અંગેના કોઈપણ પ્રશ્ન માટે કૃપા કરી સંપર્ક પેજનો ઉપયોગ કરો.'],
  // 404
  'nf.p': ['Page not found. The link may be wrong or the page has moved.', 'पृष्ठ नहीं मिला। लिंक गलत हो सकता है या पृष्ठ हट गया है।', 'પેજ મળ્યું નથી. લિંક ખોટી હોઈ શકે અથવા પેજ ખસેડાયું હોય.'],
  'nf.btn': ['Go to Home', 'होम पर जाएँ', 'હોમ પર જાઓ'],
  // footer
  'f.about': ['Faith · Seva · Culture', 'श्रद्धा · सेवा · संस्कृति', 'શ્રદ્ધા · સેવા · સંસ્કૃતિ'],
  'f.links': ['Quick Links', 'त्वरित लिंक', 'ઝડપી લિંક્સ'],
  'f.contact': ['Contact Us', 'संपर्क करें', 'સંપર્ક કરો'],
  'f.follow': ['Follow Us', 'हमें फ़ॉलो करें', 'અમને ફૉલો કરો'],
  'f.wa': ['Chat on WhatsApp', 'व्हाट्सऐप पर चैट करें', 'વોટ્સએપ પર ચેટ કરો'],
  'f.rights': ['Mahalaxmi Yuvak Mandal. All rights reserved.', 'महालक्ष्मी युवक मंडल। सर्वाधिकार सुरक्षित।', 'મહાલક્ષ્મી યુવક મંડળ. સર્વ હક્ક સ્વાધીન.'],
  'f.made': ['Designed with ❤️ for Maa Mahalaxmi', 'माँ महालक्ष्मी के लिए ❤️ से बनाया गया', 'મા મહાલક્ષ્મી માટે ❤️ થી બનાવેલ'],
  'th.title': ['Theme', 'थीम', 'થીમ'],
};

@Injectable({ providedIn: 'root' })
export class LangService {
  lang = signal<Lang>((localStorage.getItem('lang') as Lang) || 'en');
  private idx = computed(() => ORDER.indexOf(this.lang()));

  constructor() { document.documentElement.lang = this.lang(); }

  set(l: Lang) {
    this.lang.set(l);
    localStorage.setItem('lang', l);
    document.documentElement.lang = l;
  }

  /** text by key in the current language */
  t(key: string): string { return D[key]?.[this.idx()] ?? D[key]?.[0] ?? key; }
  /** text by key in a fixed language */
  tl(key: string, l: Lang): string { return D[key]?.[ORDER.indexOf(l)] ?? key; }
  /** small Gujarati sub-title, shown only in English mode */
  sub(key: string): string { return this.lang() === 'en' ? this.tl(key, 'gu') : ''; }
  /** value from a [en, hi, gu] tuple */
  pick(v: T3): string { return v[this.idx()]; }
  sub3(v: T3): string { return this.lang() === 'en' ? v[2] : ''; }
  list(v: [string[], string[], string[]]): string[] { return v[this.idx()]; }
  month(i: number): string { return MONTHS[this.lang()][i]; }
}
