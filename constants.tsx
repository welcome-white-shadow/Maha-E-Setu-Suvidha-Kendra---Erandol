
import React from 'react';
import { 
  CreditCard, 
  User, 
  FileText, 
  ShieldCheck, 
  FileBox, 
  Briefcase, 
  Landmark, 
  Printer, 
  Users, 
  FileSignature,
  Heart,
  Globe,
  Award,
  BookOpen,
  ClipboardList
} from 'lucide-react';
import { TranslationSet, Language, ServiceItem } from './types';

export const BUSINESS_NAME = "Maha E Setu Suvidha Kendra";
export const OWNER_NAME = "Nilesh Deshmukh";
export const CONTACT_NUMBER = "+91 8530602291";
export const WHATSAPP_LINK = "https://wa.me/918530602291";

export const TRANSLATIONS: Record<Language, TranslationSet> = {
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_services: "Services",
    nav_contact: "Contact",
    hero_title: "All Government Services Under One Roof",
    hero_subtitle: "Serving Erandol, Jalgaon District and nearby villages with trust and efficiency.",
    cta_whatsapp: "WhatsApp Now",
    cta_call: "Call Now",
    cta_book: "Book Appointment",
    about_title: "About Us",
    about_owner: "Founder & Owner: Nilesh Deshmukh",
    about_desc: "Maha E Setu Suvidha Kendra is your trusted local partner for all government-related documentation and digital services in Erandol and the Jalgaon region. We bridge the gap between citizens and government schemes.",
    services_title: "Our Expert Services",
    location_title: "Our Location",
    contact_info: "Get In Touch",
  },
  mr: {
    nav_home: "मुख्य पृष्ठ",
    nav_about: "आमच्याबद्दल",
    nav_services: "सेवा",
    nav_contact: "संपर्क",
    hero_title: "सर्व शासकीय सेवा एकाच छताखाली",
    hero_subtitle: "एरंडोल, जळगाव जिल्हा आणि आसपासच्या गावांना विश्वासार्ह आणि कार्यक्षम सेवा देत आहोत.",
    cta_whatsapp: "व्हॉट्सॲप करा",
    cta_call: "कॉल करा",
    cta_book: "अपॉइंटमेंट बुक करा",
    about_title: "आमच्याबद्दल माहिती",
    about_owner: "मालक: निलेश देशमुख",
    about_desc: "महा ई सेतू सुविधा केंद्र हे एरंडोल आणि जळगाव परिसरातील सर्व सरकारी कागदपत्रे आणि डिजिटल सेवांसाठी तुमचे विश्वसनीय केंद्र आहे.",
    services_title: "आमच्या सेवा",
    location_title: "आमचा पत्ता",
    contact_info: "संपर्क साधा",
  },
  hi: {
    nav_home: "मुख्य पृष्ठ",
    nav_about: "हमारे बारे में",
    nav_services: "सेवाएं",
    nav_contact: "संपर्क",
    hero_title: "सभी सरकारी सेवाएं एक ही छत के नीचे",
    hero_subtitle: "एरंडोल, जलगाँव जिला और आसपास के गांवों की विश्वसनीय सेवा।",
    cta_whatsapp: "व्हाट्सएप करें",
    cta_call: "कॉल करें",
    cta_book: "अपॉइंटमेंट बुक करें",
    about_title: "हमारे बारे में",
    about_owner: "मालिक: नीलेश देशमुख",
    about_desc: "महा ई सेतु सुविधा केंद्र एरंडोल और जलगाँव क्षेत्र में सभी सरकारी दस्तावेजों और डिजिटल सेवाओं के लिए आपका विश्वसनीय स्थानीय भागीदार है।",
    services_title: "हमारी सेवाएं",
    location_title: "हमारा स्थान",
    contact_info: "संपर्क करें",
  }
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'aadhar',
    title: { en: "Aadhar Services", mr: "आधार सेवा", hi: "आधार सेवाएं" },
    description: { en: "Aadhar update, Biometric update, and Photo correction.", mr: "आधार अपडेट, बायोमेट्रिक अपडेट आणि फोटो दुरुस्ती.", hi: "आधार अपडेट, बायोमेट्रिक अपडेट और फोटो सुधार।" },
    documents: {
      en: ["Voter ID / PAN Card", "Ration Card", "Birth Certificate", "Mobile Number"],
      mr: ["मतदान कार्ड / पॅन कार्ड", "रेशन कार्ड", "जन्म दाखला", "मोबाईल नंबर"],
      hi: ["वोटर आईडी / पैन कार्ड", "राशन कार्ड", "जन्म प्रमाण पत्र", "मोबाइल नंबर"]
    },
    icon: 'CreditCard',
    imageUrl: 'https://images.unsplash.com/photo-1622321481105-9382f768565a?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'pan',
    title: { en: "PAN Card", mr: "पॅन कार्ड", hi: "पैन कार्ड" },
    description: { en: "New PAN Card application, duplicate PAN and corrections.", mr: "नवीन पॅन कार्ड अर्ज, हरवलेले पॅन आणि दुरुस्ती.", hi: "नया पैन कार्ड आवेदन, डुप्लीकेट पैन और सुधार।" },
    documents: {
      en: ["Aadhar Card", "2 Passport Photos", "Mobile Number", "Email ID"],
      mr: ["आधार कार्ड", "२ पासपोर्ट फोटो", "मोबाईल नंबर", "ईमेल आयडी"],
      hi: ["आधार कार्ड", "2 पासपोर्ट फोटो", "मोबाइल नंबर", "ईमेल आईडी"]
    },
    icon: 'FileText',
    imageUrl: 'https://images.unsplash.com/photo-1589758438368-2151a2a88e58?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'income',
    title: { en: "Income Certificate", mr: "उत्पन्न दाखला", hi: "आय प्रमाण पत्र" },
    description: { en: "Official 1-year or 3-year income proof for students/farmers.", mr: "१ वर्ष किंवा ३ वर्षांचा अधिकृत उत्पन्नाचा दाखला.", hi: "छात्रों/किसानों के लिए आधिकारिक 1-वर्ष या 3-वर्ष का आय प्रमाण।" },
    documents: {
      en: ["Aadhar Card", "Ration Card", "Talatari Income Report", "Self Declaration"],
      mr: ["आधार कार्ड", "रेशन कार्ड", "तलाठी उत्पन्न अहवाल", "स्वयं घोषणापत्र"],
      hi: ["आधार कार्ड", "राशन कार्ड", "तलाठी आय रिपोर्ट", "स्व घोषणा पत्र"]
    },
    icon: 'Landmark',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'caste',
    title: { en: "Caste Certificate", mr: "जात प्रमाणपत्र", hi: "जाति प्रमाण पत्र" },
    description: { en: "Official community verification for SC/ST/OBC/VJNT.", mr: "SC/ST/OBC/VJNT साठी अधिकृत जात पडताळणी प्रमाणपत्र.", hi: "SC/ST/OBC/VJNT के लिए आधिकारिक जाति सत्यापन।" },
    documents: {
      en: ["Aadhar Card", "School Leaving Certificate", "Father's Caste Proof", "Ration Card"],
      mr: ["आधार कार्ड", "शाळा सोडल्याचा दाखला", "वडिलांचा जातीचा पुरावा", "रेशन कार्ड"],
      hi: ["आधार कार्ड", "स्कूल छोड़ने का प्रमाण पत्र", "पिता का जाति प्रमाण", "राशन कार्ड"]
    },
    icon: 'ShieldCheck',
    imageUrl: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'domicile',
    title: { en: "Domicile & Age", mr: "रहिवासी दाखला", hi: "अधिवास प्रमाण पत्र" },
    description: { en: "Proof of residence in Maharashtra for more than 15 years.", mr: "महाराष्ट्र राज्यात १५ वर्षांहून अधिक काळ वास्तव्याचा पुरावा.", hi: "15 वर्षों से अधिक समय से महाराष्ट्र में निवास का प्रमाण।" },
    documents: {
      en: ["Aadhar Card", "Ration Card", "School Leaving", "Voter List Copy"],
      mr: ["आधार कार्ड", "रेशन कार्ड", "शाळा सोडल्याचा दाखला", "मतदार यादी उतारा"],
      hi: ["आधार कार्ड", "राशन कार्ड", "स्कूल छोड़ना", "वोटर लिस्ट कॉपी"]
    },
    icon: 'User',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'ration',
    title: { en: "Ration Card", mr: "रेशन कार्ड सेवा", hi: "राशन कार्ड सेवाएं" },
    description: { en: "New application, name addition, or removal of members.", mr: "नवीन रेशन कार्ड, नाव वाढवणे किंवा नाव कमी करणे.", hi: "नया राशन कार्ड, नाम जोड़ना या हटाना।" },
    documents: {
      en: ["Aadhar Card", "Gas Connection Proof", "Old Ration Card (if any)", "Bank Passbook"],
      mr: ["आधार कार्ड", "गॅस कनेक्शन पुरावा", "जुने रेशन कार्ड", "बँक पासबुक"],
      hi: ["आधार कार्ड", "गैस कनेक्शन प्रमाण", "पुराना राशन कार्ड", "बैंक पासबुक"]
    },
    icon: 'FileBox',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'voter',
    title: { en: "Voter Card", mr: "मतदार नोंदणी", hi: "वोटर कार्ड" },
    description: { en: "New voter registration, correction, and PVC card prints.", mr: "नवीन मतदान नोंदणी, दुरुस्ती आणि पीव्हीसी कार्ड प्रिंट.", hi: "नया मतदाता पंजीकरण, सुधार और पीवीसी कार्ड प्रिंट।" },
    documents: {
      en: ["Aadhar Card", "Birth Certificate / 10th Marksheet", "Passport Photo", "Residence Proof"],
      mr: ["आधार कार्ड", "जन्म दाखला / १०वी मार्कशीट", "पासपोर्ट फोटो", "रहिवासी पुरावा"],
      hi: ["आधार कार्ड", "जन्म प्रमाण पत्र / 10वीं मार्कशीट", "पासपोर्ट फोटो", "निवास प्रमाण"]
    },
    icon: 'Users',
    imageUrl: 'https://images.unsplash.com/photo-1540910419316-ce7113e63590?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'mahadbt',
    title: { en: "MahaDBT", mr: "महाडीबीटी योजना", hi: "महाडीबीटी योजनाएं" },
    description: { en: "Online application for government scholarships and schemes.", mr: "शासकीय शिष्यवृत्ती आणि योजनांसाठी ऑनलाइन अर्ज.", hi: "सरकारी छात्रवृत्ति और योजनाओं के लिए ऑनलाइन आवेदन।" },
    documents: {
      en: ["College Admission Receipt", "Income Certificate", "Caste Certificate", "Bank Passbook"],
      mr: ["कॉलेज प्रवेश पावती", "उत्पन्न दाखला", "जात प्रमाणपत्र", "बँक पासबुक"],
      hi: ["कॉलेज प्रवेश रसीद", "आय प्रमाण पत्र", "जाति प्रमाण पत्र", "बैंक पासबुक"]
    },
    icon: 'BookOpen',
    imageUrl: 'https://images.unsplash.com/photo-1523050335392-93851179ae22?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'land',
    title: { en: "Land Records", mr: "सातबारा/उतारा", hi: "भूमि रिकॉर्ड" },
    description: { en: "Digital 7/12, 8A and property records download.", mr: "डिजिटल सातबारा, ८अ आणि फेरफार उतारा.", hi: "डिजिटल 7/12, 8A और संपत्ति रिकॉर्ड डाउनलोड।" },
    documents: {
      en: ["Survey Number / Gat No", "Village Name", "Old 7/12 Copy"],
      mr: ["सर्व्हे नंबर / गट नंबर", "गावाचे नाव", "जुनी सातबारा प्रत"],
      hi: ["सर्वे नंबर / गट नंबर", "गांव का नाम", "पुरानी 7/12 कॉपी"]
    },
    icon: 'Globe',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'pension',
    title: { en: "Pension Schemes", mr: "पेन्शन योजना", hi: "पेंशन योजनाएं" },
    description: { en: "Sanjay Gandhi Niradhar and old age pension applications.", mr: "संजय गांधी निराधार आणि श्रावणबाळ पेन्शन योजना अर्ज.", hi: "संजय गांधी निराधार और वृद्धावस्था पेंशन आवेदन।" },
    documents: {
      en: ["Aadhar Card", "Income Proof", "Age Certificate", "Bank Passbook"],
      mr: ["आधार कार्ड", "उत्पन्न दाखला", "वयाचा दाखला", "बँक पासबुक"],
      hi: ["आधार कार्ड", "आय प्रमाण", "आयु प्रमाण पत्र", "बैंक पासबुक"]
    },
    icon: 'Heart',
    imageUrl: 'https://images.unsplash.com/photo-1581578731522-745505146317?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'driving',
    title: { en: "Driving License", mr: "ड्रायव्हिंग लायसन्स", hi: "ड्राइविंग लाइसेंस" },
    description: { en: "Learner license, Renewal and online DL forms.", mr: "लर्निंग लायसन्स, नूतनीकरण आणि ऑनलाइन फॉर्म.", hi: "लर्निंग लाइसेंस, नवीनीकरण और ऑनलाइन फॉर्म।" },
    documents: {
      en: ["Aadhar Card", "Mobile Number", "Address Proof", "Eye Test Certificate"],
      mr: ["आधार कार्ड", "मोबाईल नंबर", "रहिवासी पुरावा", "डोळे तपासणी प्रमाणपत्र"],
      hi: ["आधार कार्ड", "मोबाइल नंबर", "पता प्रमाण", "नेत्र परीक्षण प्रमाण पत्र"]
    },
    icon: 'ClipboardList',
    imageUrl: 'https://images.unsplash.com/photo-1603566126620-3b36441d401a?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'other',
    title: { en: "Other Services", mr: "इतर सेवा", hi: "अन्य सेवाएं" },
    description: { en: "Birth/Death certificates, Gazetted name change.", mr: "जन्म/मृत्यू दाखला, गॅझेट नाव बदलणे.", hi: "जन्म/मृत्यु प्रमाण पत्र, राजपत्र नाम परिवर्तन।" },
    documents: {
      en: ["Relevant Proofs", "Aadhar Card", "Affidavit"],
      mr: ["संबंधित पुरावे", "आधार कार्ड", "प्रतिज्ञापत्र"],
      hi: ["संबंधित प्रमाण", "आधार कार्ड", "शपथ पत्र"]
    },
    icon: 'FileSignature',
    imageUrl: 'https://images.unsplash.com/photo-1586281380117-5a60ae2050cc?q=80&w=600&auto=format&fit=crop'
  }
];

export const SERVICE_ICONS: Record<string, React.ReactNode> = {
  CreditCard: <CreditCard className="w-8 h-8 text-primary" />,
  FileText: <FileText className="w-8 h-8 text-primary" />,
  User: <User className="w-8 h-8 text-primary" />,
  ShieldCheck: <ShieldCheck className="w-8 h-8 text-primary" />,
  FileBox: <FileBox className="w-8 h-8 text-primary" />,
  Briefcase: <Briefcase className="w-8 h-8 text-primary" />,
  Landmark: <Landmark className="w-8 h-8 text-primary" />,
  Printer: <Printer className="w-8 h-8 text-primary" />,
  Users: <Users className="w-8 h-8 text-primary" />,
  FileSignature: <FileSignature className="w-8 h-8 text-primary" />,
  Heart: <Heart className="w-8 h-8 text-primary" />,
  Globe: <Globe className="w-8 h-8 text-primary" />,
  Award: <Award className="w-8 h-8 text-primary" />,
  BookOpen: <BookOpen className="w-8 h-8 text-primary" />,
  ClipboardList: <ClipboardList className="w-8 h-8 text-primary" />,
};
