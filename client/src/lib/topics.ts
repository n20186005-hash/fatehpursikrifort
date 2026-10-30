// Central content registry for the 43 long-tail topic pages.
// Single source of truth for both the React components and the prerender script.
// Hindi is the primary language; English is provided for the bilingual toggle.

export type Lang = "hi" | "en";
export type Group = "visit" | "monuments" | "history" | "food" | "routes";

export interface TopicSection {
  heading: string;
  body: string;
}

export interface TopicContent {
  h1: string;
  metaTitle: string;
  metaDescription: string;
  lead: string;
  sections: TopicSection[];
  faq: [string, string][];
}

export interface Topic {
  slug: string;
  group: Group;
  updated: string;
  related: string[];
  hi: TopicContent;
  en: TopicContent;
}

export const TOPIC_GROUPS: Record<Group, { hi: string; en: string }> = {
  visit: { hi: "यात्रा निर्णय", en: "Visit decisions" },
  monuments: { hi: "मुख्य ऐतिहासिक भवन", en: "Historic monuments" },
  history: { hi: "इतिहास और संस्कृति", en: "History & culture" },
  food: { hi: "आसपास का भोजन", en: "Food nearby" },
  routes: { hi: "यात्रा-मार्ग और संयोजन", en: "Routes & combinations" },
};

export const GROUP_ORDER: Group[] = ["visit", "monuments", "history", "food", "routes"];

export const TOPICS: Topic[] = [
  // ===== A. VISIT DECISIONS (11) =====
  {
    slug: "where-is-fatehpur-sikri",
    group: "visit",
    updated: "2026-10-23",
    related: ["fort-or-historic-city", "agra-to-fatehpur-sikri", "fatehpur-sikri-tickets", "best-time-to-visit"],
    hi: {
      h1: "फ़तेहपुर सीकरी कहाँ है: ज़िला, राज्य और नक़्शा",
      metaTitle: "फ़तेहपुर सीकरी कहाँ है: ज़िला, राज्य और दूरी (2026)",
      metaDescription:
        "फ़तेहपुर सीकरी कहाँ है? यह उत्तर प्रदेश के आगरा ज़िले में है, राजस्थान नहीं। आगरा से दूरी, पिन कोड और नक़्शा यहाँ जानें।",
      lead:
        "फ़तेहपुर सीकरी उत्तर प्रदेश के आगरा ज़िले में स्थित एक विश्व धरोहर स्थल है। यह आगरा शहर के पश्चिम-दक्षिण में लगभग 37–40 किलोमीटर दूर है और राजस्थान राज्य में नहीं पड़ता।",
      sections: [
        {
          heading: "किस राज्य और ज़िले में है?",
          body:
            "फ़तेहपुर सीकरी उत्तर प्रदेश (Uttar Pradesh) राज्य के आगरा ज़िले (Agra district) में है। कई लोग इसे राजस्थान से जोड़ते हैं क्योंकि यहाँ से राजस्थान की सीमा कुछ ही दूरी पर है, लेकिन प्रशासनिक रूप से यह पूरी तरह उत्तर प्रदेश में आता है। पता: Dadupura, Fatehpur Sikri, Uttar Pradesh 283110, India।",
        },
        {
          heading: "आगरा से कितनी दूरी है?",
          body:
            "यह आगरा के मुख्य शहर से लगभग 37 से 40 किलोमीटर पश्चिम में स्थित है। सड़क मार्ग से यहाँ पहुँचने में आम तौर पर 1 से 1.5 घंटे लगते हैं, यातायात और मार्ग पर निर्भर करते हुए।",
        },
        {
          heading: "नज़दीकी रेलवे स्टेशन और शहर",
          body:
            "सबसे नज़दीकी प्रमुख रेलवे स्टेशन आगरा कैंट (Agra Cantt) और आगरा फ़ोर्ट हैं। फ़तेहपुर सीकरी का अपना छोटा रेलवे स्टेशन (Fatehpur Sikri railway station) भी है, जो आगरा–जयपुर लाइन पर है। नज़दीकी हवाई अड्डा आगरा (Kheria) या दिल्ली का इंदिरा गाँधी अंतरराष्ट्रीय हवाई अड्डा है।",
        },
        {
          heading: "नक़्शा और पिन कोड",
          body:
            "प्लस कोड (Plus Code) 3MW8+MF है और पिन कोड 283110 है। Google Maps या अन्य मानचित्र ऐप में 'Fatehpur Sikri, Uttar Pradesh 283110' खोजने पर यह सही स्थान दिखाता है। कृपया यात्रा से पहले नवीनतम मार्ग की पुष्टि करें।",
        },
      ],
      faq: [
        ["फ़तेहपुर सीकरी किस ज़िले में है?", "यह उत्तर प्रदेश के आगरा ज़िले में है, राजस्थान नहीं।"],
        ["क्या फ़तेहपुर सीकरी राजस्थान में है?", "नहीं, यह उत्तर प्रदेश के आगरा ज़िले में है, हालाँकि राजस्थान की सीमा नज़दीक है।"],
        ["आगरा से फ़तेहपुर सीकरी कितनी दूर है?", "लगभग 37–40 किलोमीटर पश्चिम, सड़क मार्ग से 1–1.5 घंटे।"],
      ],
    },
    en: {
      h1: "Where is Fatehpur Sikri: District, State and Map",
      metaTitle: "Where is Fatehpur Sikri: District, State and Distance (2026)",
      metaDescription:
        "Where is Fatehpur Sikri? It is in Agra district, Uttar Pradesh — not Rajasthan. Find the distance from Agra, pin code and map here.",
      lead:
        "Fatehpur Sikri is a UNESCO World Heritage Site in Agra district, Uttar Pradesh. It lies about 37–40 km west of the city of Agra and is not in Rajasthan.",
      sections: [
        {
          heading: "Which state and district?",
          body:
            "Fatehpur Sikri is in Agra district of Uttar Pradesh (UP). Many travellers associate it with Rajasthan because the state border is not far, but administratively it belongs entirely to Uttar Pradesh. Address: Dadupura, Fatehpur Sikri, Uttar Pradesh 283110, India.",
        },
        {
          heading: "How far from Agra?",
          body:
            "It is roughly 37–40 km west of central Agra. By road the drive usually takes 1 to 1.5 hours, depending on traffic and the route taken.",
        },
        {
          heading: "Nearest railway station and city",
          body:
            "The main nearby railheads are Agra Cantt and Agra Fort. Fatehpur Sikri also has its own small railway station on the Agra–Jaipur line. The nearest airports are Agra (Kheria) and Delhi (Indira Gandhi International).",
        },
        {
          heading: "Map and pin code",
          body:
            "The Plus Code is 3MW8+MF and the pin code is 283110. Searching 'Fatehpur Sikri, Uttar Pradesh 283110' on a maps app shows the correct location. Always confirm the latest route before travelling.",
        },
      ],
      faq: [
        ["Which district is Fatehpur Sikri in?", "It is in Agra district of Uttar Pradesh, not Rajasthan."],
        ["Is Fatehpur Sikri in Rajasthan?", "No, it is in Agra district, Uttar Pradesh, though the Rajasthan border is nearby."],
        ["How far is Fatehpur Sikri from Agra?", "About 37–40 km west; 1–1.5 hours by road."],
      ],
    },
  },
  {
    slug: "fort-or-historic-city",
    group: "visit",
    updated: "2026-10-23",
    related: ["where-is-fatehpur-sikri", "history-of-fatehpur-sikri", "buland-darwaza", "agra-gate-and-city-gates"],
    hi: {
      h1: "फ़तेहपुर सीकरी क़िला या ऐतिहासिक नगरी: अंतर समझें",
      metaTitle: "फ़तेहपुर सीकरी क़िला या ऐतिहासिक नगरी: क्या अंतर है?",
      metaDescription:
        "फ़तेहपुर सीकरी 'क़िला' है या एक ऐतिहासिक शहर? यह यूनेस्को विश्व धरोहर नगरी है जिसमें कई महल, मस्जिद और द्वार शामिल हैं।",
      lead:
        "फ़तेहपुर सीकरी एक विशाल मुग़ल नगरी है, न कि केवल एक अकेला क़िला। इसमें महलों का समूह, जामा मस्जिद, बुलंद दरवाज़ा, सलीम चिश्ती की दरगाह और कई ऐतिहासिक द्वार शामिल हैं। 'क़िला' शब्द आम बोलचाल में परिसर के लिए प्रयुक्त होता है।",
      sections: [
        {
          heading: "यह एक नियोजित मुग़ल राजधानी थी",
          body:
            "सम्राट अकबर ने 1570 के दशक में यहाँ एक नई राजधानी बसाई थी। यहाँ केवल एक क़िलेबंदी नहीं, बल्कि महल, प्रशासनिक भवन, मस्जिद, बाज़ार और आवासीय क्षेत्र शामिल थे — एक पूरी योजनाबद्ध नगरी।",
        },
        {
          heading: "'क़िला' शब्द क्यों प्रयुक्त होता है?",
          body:
            "स्थानीय लोग और पर्यटन में इसे कभी-कभी 'Fatehpur Sikri Fort' या 'क़िला' कहा जाता है क्योंकि परिसर के चारों ओर प्राचीर (दीवार) है। लेकिन यूनेस्को और आधिकारिक विवरण इसे एक 'विश्व धरोहर नगरी' (historic city) के रूप में परिभाषित करते हैं।",
        },
        {
          heading: "मुख्य भवनों का समूह",
          body:
            "मुख्य आकर्षणों में बुलंद दरवाज़ा, जामा मस्जिद, सलीम चिश्ती की दरगाह, पंच महल, दीवान-ए-ख़ास, दीवान-ए-आम, जोधा बाई महल और बीरबल महल शामिल हैं। इनमें से प्रत्येक की अपनी स्वतंत्र पृष्ठ पर जानकारी उपलब्ध है।",
        },
        {
          heading: "खुला परिसर बनाम धार्मिक क्षेत्र",
          body:
            "नगरी का एक हिस्सा मुक्त रूप से घूमने योग्य है, जबकि जामा मस्जिद और दरगाह का क्षेत्र धार्मिक स्थल है जहाँ ड्रेस कोड और जूते उतारने जैसे नियम लागू होते हैं।",
        },
      ],
      faq: [
        ["क्या फ़तेहपुर सीकरी एक क़िला है?", "यह मूल रूप से एक मुग़ल राजधानी नगरी है; 'क़िला' शब्द परिसर के लिए बोलचाल में प्रयुक्त होता है।"],
        ["फ़तेहपुर सीकरी में मुख्य क्या है?", "महल, मस्जिद, दरगाह और ऐतिहासिक द्वारों का समूह।"],
        ["यह यूनेस्को विश्व धरोहर है?", "हाँ, 1986 से यह यूनेस्को विश्व धरोहर स्थल है।"],
      ],
    },
    en: {
      h1: "Fatehpur Sikri Fort or Historic City: Understanding the Difference",
      metaTitle: "Fatehpur Sikri Fort or Historic City: What's the Difference?",
      metaDescription:
        "Is Fatehpur Sikri a 'fort' or a historic city? It is a UNESCO World Heritage city containing palaces, a mosque and gateways.",
      lead:
        "Fatehpur Sikri is a vast Mughal city, not a single isolated fort. It includes palace complexes, the Jama Masjid, Buland Darwaza, the tomb of Salim Chishti and several historic gateways. The word 'fort' is commonly used for the walled complex.",
      sections: [
        {
          heading: "It was a planned Mughal capital",
          body:
            "Emperor Akbar founded a new capital here in the 1570s. It was not merely a fortification but a planned city with palaces, administrative buildings, a mosque, bazaars and residential areas.",
        },
        {
          heading: "Why is the word 'fort' used?",
          body:
            "Locals and tourism sometimes call it 'Fatehpur Sikri Fort' because the complex is enclosed by a wall. However, UNESCO and official descriptions define it as a historic city (World Heritage city).",
        },
        {
          heading: "The cluster of main monuments",
          body:
            "Key highlights include Buland Darwaza, Jama Masjid, the tomb of Salim Chishti, Panch Mahal, Diwan-i-Khas, Diwan-i-Am, Jodha Bai's palace and Birbal's palace. Each has its own page with details.",
        },
        {
          heading: "Open area vs religious zone",
          body:
            "Part of the city is freely walkable, while the Jama Masjid and dargah area is a religious site where dress code and shoe-removal rules apply.",
        },
      ],
      faq: [
        ["Is Fatehpur Sikri a fort?", "It is fundamentally a Mughal capital city; 'fort' is a colloquial term for the walled complex."],
        ["What is the main thing inside?", "A cluster of palaces, a mosque, a dargah and historic gateways."],
        ["Is it a UNESCO World Heritage Site?", "Yes, inscribed as a World Heritage Site in 1986."],
      ],
    },
  },
  {
    slug: "history-of-fatehpur-sikri",
    group: "visit",
    updated: "2026-10-23",
    related: ["fort-or-historic-city", "why-fatehpur-sikri-was-abandoned", "akbar-religious-dialogues", "fatehpur-sikri-unesco-heritage"],
    hi: {
      h1: "फ़तेहपुर सीकरी का इतिहास: किसने और कब बसाई",
      metaTitle: "फ़तेहपुर सीकरी का इतिहास: अकबर, निर्माण और राजधानी",
      metaDescription:
        "फ़तेहपुर सीकरी का इतिहास: इसे सम्राट अकबर ने कब बसाया, यह कितने वर्षों तक राजधानी रही और आगे क्या हुआ।",
      lead:
        "फ़तेहपुर सीकरी की स्थापना सम्राट अकबर ने की थी। यह 1570 के दशक में मुग़ल साम्राज्य की राजधानी बनी और लगभग 1571 से 1585 तक मुख्य राजधानी रही, जिसके बाद दरबार लाहौर और फिर आगरा ले जाया गया।",
      sections: [
        {
          heading: "अकबर और सलीम चिश्ती",
          body:
            "किवदंती है कि अकबर ने सूफ़ी संत सलीम चिश्ती के आशीर्वाद से पुत्र (भविष्य के सम्राट जहाँगीर) की प्राप्ति के बाद यहाँ नगरी बसाने का निर्णय लिया। संत का मकबरा आज भी यहाँ स्थित है।",
        },
        {
          heading: "निर्माण काल",
          body:
            "निर्माण मुख्य रूप से 1571 के आसपास शुरू हुआ और 1580 के दशक तक जारी रहा। लाल बलुआ पत्थर का उपयोग किया गया, जिससे पूरा परिसर एक ही स्वरूप का प्रतीत होता है।",
        },
        {
          heading: "राजधानी के रूप में अवधि",
          body:
            "यह लगभग 1571 से 1585 तक मुग़ल राजधानी रही। 1585 में अकबर ने दरबार लाहौर स्थानांतरित कर दिया (उत्तर-पश्चिम सीमांत प्रशासन के कारण), और बाद में राजधानी आगरा लौट आई।",
        },
        {
          heading: "बाद का इतिहास",
          body:
            "राजधानी स्थानांतरित होने के बाद भी यहाँ कुछ समय तक उपयोग होता रहा, लेकिन धीरे-धीरे यह परित्यक्त हो गया। आज यह भारत के सबसे सुरक्षित मुग़ल स्मारकों में से एक है।",
        },
      ],
      faq: [
        ["फ़तेहपुर सीकरी किसने बनवाया?", "सम्राट अकबर ने 1570 के दशक में बसाया।"],
        ["यह कितने वर्षों तक राजधानी रही?", "लगभग 1571 से 1585 तक, यानी करीब 14 वर्ष।"],
        ["अकबर ने राजधानी यहाँ से क्यों हटाई?", "राजनीतिक कारणों और उत्तर-पश्चिम सीमांत प्रशासन के लिए; जल आपूर्ति का मुद्दा भी चर्चित है (अलग पृष्ठ देखें)।"],
      ],
    },
    en: {
      h1: "History of Fatehpur Sikri: Who Built It and When",
      metaTitle: "History of Fatehpur Sikri: Akbar, Construction and the Capital",
      metaDescription:
        "History of Fatehpur Sikri: when Emperor Akbar founded it, how long it served as capital and what happened next.",
      lead:
        "Fatehpur Sikri was founded by Emperor Akbar. It became the Mughal capital in the 1570s and served as the main capital from about 1571 to 1585, after which the court moved to Lahore and then Agra.",
      sections: [
        {
          heading: "Akbar and Salim Chishti",
          body:
            "Tradition holds that Akbar decided to build the city after the Sufi saint Salim Chishti blessed him with a son (the future Emperor Jahangir). The saint's tomb still stands here.",
        },
        {
          heading: "Period of construction",
          body:
            "Construction began around 1571 and continued into the 1580s. Red sandstone was used throughout, giving the complex a unified appearance.",
        },
        {
          heading: "Duration as capital",
          body:
            "It served as the Mughal capital from about 1571 to 1585. In 1585 Akbar moved the court to Lahore (for north-western frontier administration) and later the capital returned to Agra.",
        },
        {
          heading: "Later history",
          body:
            "After the capital moved, the city remained partly in use for a while but gradually fell into disuse. Today it is one of India's best-preserved Mughal monuments.",
        },
      ],
      faq: [
        ["Who built Fatehpur Sikri?", "Emperor Akbar founded it in the 1570s."],
        ["How long was it the capital?", "About 1571 to 1585, roughly 14 years."],
        ["Why did Akbar move the capital away?", "Political reasons and north-western frontier administration; water supply is also discussed (see separate page)."],
      ],
    },
  },
  {
    slug: "fatehpur-sikri-tickets",
    group: "visit",
    updated: "2026-10-23",
    related: ["fatehpur-sikri-timings", "entrances-and-map", "parking-and-battery-bus", "where-is-fatehpur-sikri"],
    hi: {
      h1: "फ़तेहपुर सीकरी का टिकट: दर, प्रवेश और आधिकारिक खरीद",
      metaTitle: "फ़तेहपुर सीकरी टिकट दर 2026: भारतीय, विदेशी और नि:शुल्क प्रवेश",
      metaDescription:
        "फ़तेहपुर सीकरी का टिकट कितने का है? भारतीय, विदेशी दर, 15 वर्ष से कम उम्र के बच्चों की नि:शुल्क प्रवेश और आधिकारिक खरीद की जानकारी।",
      lead:
        "फ़तेहपुर सीकरी का प्रवेश टिकट भारतीय/SAARC/BIMSTEC पर्यटकों के लिए ₹50 और अन्य विदेशी पर्यटकों के लिए ₹610 (लगभग, 23 अक्टूबर 2026 के अनुसार) है। 15 वर्ष से कम उम्र के बच्चों का प्रवेश नि:शुल्क है। कृपया खरीद के समय आधिकारिक प्रणाली की पुष्टि करें।",
      sections: [
        {
          heading: "वर्तमान दरें (जाँच तिथि: 23 अक्टूबर 2026)",
          body:
            "उत्तर प्रदेश पर्यटन की वर्तमान जानकारी के अनुसार भारतीय नागरिकों, SAARC और BIMSTEC देशों के पर्यटकों के लिए ₹50 और अन्य विदेशी पर्यटकों के लिए ₹610 है। कुछ पुराने ASI पृष्ठ अलग दरें दिखा सकते हैं — खरीद के समय आधिकारिक टिकट प्रणाली (या ASI/यूपी पर्यटन काउंटर) की पुष्टि अंतिम मानें।",
        },
        {
          heading: "नि:शुल्क प्रवेश",
          body:
            "15 वर्ष से कम उम्र के बच्चों का प्रवेश नि:शुल्क है। धार्मिक क्षेत्र (जामा मस्जिद और सलीम चिश्ती दरगाह) में प्रवेश आम तौर पर नि:शुल्क रहता है, लेकिन मुख्य स्मारक परिसर के लिए टिकट लागू होता है।",
        },
        {
          heading: "टिकट कहाँ से खरीदें",
          body:
            "टिकट आधिकारिक काउंटरों या सरकारी ई-टिकट प्रणाली से खरीदें। कृपया केवल आधिकारिक स्रोतों से ही टिकट लें और अनधिकृत व्यक्तियों से टिकट न खरीदें।",
        },
        {
          heading: "अन्य जानकारी",
          body:
            "यह एक गैर-आधिकारिक, गैर-व्यावसायिक मार्गदर्शिका है। टिकट दरें समय-समय पर बदल सकती हैं; यात्रा के पूर्व आधिकारिक स्रोत की पुष्टि अनिवार्य है।",
        },
      ],
      faq: [
        ["फ़तेहपुर सीकरी का टिकट कितने का है?", "भारतीयों के लिए ₹50 और अन्य विदेशियों के लिए ₹610 (23 अक्टूबर 2026 के अनुसार)।"],
        ["बच्चों का टिकट मुफ़्त है?", "हाँ, 15 वर्ष से कम उम्र के बच्चों का प्रवेश नि:शुल्क है।"],
        ["टिकट कहाँ से खरीदें?", "आधिकारिक काउंटर या सरकारी ई-टिकट प्रणाली से।"],
      ],
    },
    en: {
      h1: "Fatehpur Sikri Tickets: Rates, Entry and Official Purchase",
      metaTitle: "Fatehpur Sikri Ticket Price 2026: Indian, Foreign and Free Entry",
      metaDescription:
        "How much is the Fatehpur Sikri ticket? Indian/foreign rates, free entry for children under 15 and where to buy officially.",
      lead:
        "The entry ticket to Fatehpur Sikri is about ₹50 for Indian/SAARC/BIMSTEC visitors and ₹610 for other foreign visitors (as of 23 October 2026). Children under 15 enter free. Please confirm with the official system at the time of purchase.",
      sections: [
        {
          heading: "Current rates (checked 23 October 2026)",
          body:
            "Per Uttar Pradesh tourism, Indian citizens and SAARC/BIMSTEC visitors pay ₹50 and other foreign visitors ₹610. Some older ASI pages may show different figures — always treat the official ticket counter or e-ticket system at the time of purchase as final.",
        },
        {
          heading: "Free entry",
          body:
            "Children under 15 enter free. The religious precinct (Jama Masjid and the tomb of Salim Chishti) is generally free to enter, while the ticket applies to the main monument complex.",
        },
        {
          heading: "Where to buy",
          body:
            "Buy tickets at official counters or the government e-ticket system. Use only official sources and avoid buying from unauthorised persons.",
        },
        {
          heading: "Other notes",
          body:
            "This is an unofficial, non-commercial guide. Rates can change; confirm with official sources before your visit.",
        },
      ],
      faq: [
        ["How much is the Fatehpur Sikri ticket?", "₹50 for Indians and ₹610 for other foreigners (as of 23 Oct 2026)."],
        ["Is the ticket free for children?", "Yes, children under 15 enter free."],
        ["Where do I buy tickets?", "At official counters or the government e-ticket system."],
      ],
    },
  },
  {
    slug: "fatehpur-sikri-timings",
    group: "visit",
    updated: "2026-10-23",
    related: ["fatehpur-sikri-tickets", "best-time-to-visit", "how-long-to-visit", "entrances-and-map"],
    hi: {
      h1: "फ़तेहपुर सीकरी का समय: खुलने और बंद होने के घंटे",
      metaTitle: "फ़तेहपुर सीकरी का समय 2026: खुलने का समय और साप्ताहिक अवकाश",
      metaDescription:
        "फ़तेहपुर सीकरी कब खुलता है? सूर्योदय से सूर्यास्त तक, साप्ताहिक बंदी की जानकारी और धार्मिक क्षेत्र के नियम।",
      lead:
        "फ़तेहपुर सीकरी आम तौर पर सूर्योदय से सूर्यास्त तक खुला रहता है। यहाँ साप्ताहिक बंदी नहीं होती, लेकिन कुछ स्रोत सुबह 6:00–6:30 से शाम 5:30–6:30 तक का समय बताते हैं। यात्रा से पहले आधिकारिक समय की पुष्टि करें।",
      sections: [
        {
          heading: "खुलने का समय",
          body:
            "स्मारक परिसर सूर्योदय से सूर्यास्त तक खुला रहता है। कुछ आधिकारिक स्रोत लगभग 6:00 या 6:30 बजे सुबह से 17:30 या 18:30 बजे शाम तक का समय देते हैं। मौसम के अनुसार समय बदल सकता है।",
        },
        {
          heading: "साप्ताहिक अवकाश",
          body:
            "स्मारक आम तौर पर सभी दिन खुला रहता है और नियमित साप्ताहिक बंदी नहीं होती। त्योहारों या विशेष परिस्थितियों में समय भिन्न हो सकता है, इसलिए आधिकारिक स्रोत की पुष्टि करें।",
        },
        {
          heading: "धार्मिक क्षेत्र के नियम",
          body:
            "जामा मस्जिद और सलीम चिश्ती दरगाह परिसर में नमाज़ के समय या धार्मिक अवसरों पर प्रवेश प्रबंधन भिन्न हो सकता है। जूते उतारना और शालीन वस्त्र अनिवार्य है।",
        },
        {
          heading: "सर्वोत्तम घंटे",
          body:
            "गर्मियों में सुबह जल्दी या शाम को जाना बेहतर होता है ताकि तेज़ धूप और गर्मी से बचा जा सके। सर्दियों में दिन भर घूमना सुविधाजनक है।",
        },
      ],
      faq: [
        ["फ़तेहपुर सीकरी कब खुलता है?", "सूर्योदय से सूर्यास्त तक, लगभग 6:00–18:30 (मौसम अनुसार)।"],
        ["क्या यह सोमवार बंद रहता है?", "नहीं, यह आम तौर पर सभी दिन खुला रहता है।"],
        ["क्या समय की पुष्टि करनी चाहिए?", "हाँ, यात्रा से पहले आधिकारिक स्रोत से पुष्टि करें।"],
      ],
    },
    en: {
      h1: "Fatehpur Sikri Timings: Opening and Closing Hours",
      metaTitle: "Fatehpur Sikri Timings 2026: Opening Hours and Weekly Closure",
      metaDescription:
        "When does Fatehpur Sikri open? From sunrise to sunset, weekly closure info and religious-precinct rules.",
      lead:
        "Fatehpur Sikri is generally open from sunrise to sunset. There is no regular weekly closure, though some sources cite hours from about 6:00–6:30 am to 5:30–6:30 pm. Confirm the official timing before your visit.",
      sections: [
        {
          heading: "Opening hours",
          body:
            "The monument complex is open from sunrise to sunset. Some official sources list hours from about 6:00 or 6:30 am to 5:30 or 6:30 pm. Hours may vary by season.",
        },
        {
          heading: "Weekly closure",
          body:
            "The monument is generally open every day with no regular weekly closure. On festivals or special circumstances timings may differ, so confirm with official sources.",
        },
        {
          heading: "Religious precinct rules",
          body:
            "Inside the Jama Masjid and the tomb of Salim Chishti, access may be managed around prayer times or religious occasions. Removing shoes and modest dress are required.",
        },
        {
          heading: "Best hours",
          body:
            "In summer, go early morning or late afternoon to avoid harsh sun and heat. In winter, the whole day is comfortable for walking.",
        },
      ],
      faq: [
        ["When does Fatehpur Sikri open?", "Sunrise to sunset, roughly 6:00–18:30 depending on season."],
        ["Is it closed on Mondays?", "No, it is generally open every day."],
        ["Should I confirm the timing?", "Yes, confirm with official sources before visiting."],
      ],
    },
  },
  {
    slug: "agra-to-fatehpur-sikri",
    group: "visit",
    updated: "2026-10-23",
    related: ["where-is-fatehpur-sikri", "parking-and-battery-bus", "agra-fatehpur-sikri-day-trip", "best-time-to-visit"],
    hi: {
      h1: "आगरा से फ़तेहपुर सीकरी: बस, टैक्सी और स्वयं ड्राइव",
      metaTitle: "आगरा से फ़तेहपुर सीकरी कैसे पहुँचें: बस, टैक्सी, सेल्फ-ड्राइव",
      metaDescription:
        "आगरा से फ़तेहपुर सीकरी जाने के तरीके: यूपी रोडवेज बस, टैक्सी/कैब, और स्वयं गाड़ी से दूरी और समय।",
      lead:
        "आगरा से फ़तेहपुर सीकरी पहुँचने के मुख्य तरीके यूपी रोडवेज (UP Roadways) की बसें, टैक्सी/कैब और स्वयं की गाड़ी हैं। सड़क दूरी लगभग 37–40 किलोमीटर है और ड्राइव 1–1.5 घंटे का होता है।",
      sections: [
        {
          heading: '<a href="/en/agra-to-fatehpur-sikri/">Bus (UP Roadways)</a>',
          body:
            "आगरा ईदगाह बस स्टैंड (Idgah Bus Stand) या आगरा कैंट से फ़तेहपुर सीकरी के लिए सरकारी बसें (UPSRTC/UP Roadways) नियमित चलती हैं। यह सबसे किफ़ायती विकल्प है, लेकिन समय और आराम बस अड्डे के शेड्यूल पर निर्भर करते हैं।",
        },
        {
          heading: "टैक्सी और कैब",
          body:
            "आगरा से प्राइवेट टैक्सी या ऐप-आधारित कैब (जैसे Ola/Uber, यदि उपलब्ध) से सीधे फ़तेहपुर सीकरी जाया जा सकता है। यह आरामदायक है और रुकने की स्वतंत्रता देता है, लेकिन किराया अधिक होता है।",
        },
        {
          heading: "स्वयं गाड़ी (Self-drive)",
          body:
            "आगरा से सुलभ सड़क मार्ग है। स्वयं गाड़ी से जाने पर पार्किंग की व्यवस्था फ़तेहपुर सीकरी के नज़दीक उपलब्ध है (पार्किंग पृष्ठ देखें)। मार्ग पर यातायात और मौसम की जाँच करें।",
        },
        {
          heading: "सुझाव",
          body:
            "एक दिन में आगरा के ताजमहल और आगरा क़िला के साथ फ़तेहपुर सीकरी को जोड़ना संभव है, लेकिन समय सीमित रहेगा। विस्तृत योजना के लिए 'आगरा–फ़तेहपुर सीकरी दिन यात्रा' पृष्ठ देखें।",
        },
      ],
      faq: [
        ["आगरा से बस कहाँ से मिलती है?", "आगरा ईदगाह बस स्टैंड या कैंट से UPSRTC बसें।"],
        ["आगरा से फ़तेहपुर सीकरी कितनी दूर है?", "लगभग 37–40 किमी, 1–1.5 घंटे की ड्राइव।"],
        ["क्या कैब से जाना बेहतर है?", "आराम और लचीलेपन के लिए हाँ, लेकिन किराया अधिक होता है।"],
      ],
    },
    en: {
      h1: "Agra to Fatehpur Sikri: Bus, Taxi and Self-drive",
      metaTitle: "How to Reach Fatehpur Sikri from Agra: Bus, Taxi, Self-drive",
      metaDescription:
        "Ways from Agra to Fatehpur Sikri: UP Roadways bus, taxi/cab, and self-drive distance and time.",
      lead:
        "The main ways from Agra to Fatehpur Sikri are UP Roadways buses, taxi/cab and your own vehicle. The road distance is about 37–40 km and the drive takes 1–1.5 hours.",
      sections: [
        {
          heading: "Bus (UP Roadways)",
          body:
            "Government buses (UPSRTC/UP Roadways) run regularly from Agra Idgah Bus Stand or Agra Cantt to Fatehpur Sikri. This is the most economical option, but timing and comfort depend on the stand schedule.",
        },
        {
          heading: "Taxi and cab",
          body:
            "A private taxi or app-based cab (e.g. Ola/Uber where available) can take you directly from Agra. It is comfortable and offers flexibility to stop, but costs more.",
        },
        {
          heading: "Self-drive",
          body:
            "There is a good road from Agra. If driving yourself, parking is available near Fatehpur Sikri (see parking page). Check traffic and weather on the route.",
        },
        {
          heading: "Tip",
          body:
            "It is possible to combine Fatehpur Sikri with the Taj Mahal and Agra Fort in one day, but time will be tight. See the 'Agra–Fatehpur Sikri day trip' page for a detailed plan.",
        },
      ],
      faq: [
        ["Where do buses leave from in Agra?", "From Agra Idgah Bus Stand or Cantt on UPSRTC buses."],
        ["How far is Fatehpur Sikri from Agra?", "About 37–40 km, a 1–1.5 hour drive."],
        ["Is a cab better?", "For comfort and flexibility yes, but it costs more."],
      ],
    },
  },
  {
    slug: "parking-and-battery-bus",
    group: "visit",
    updated: "2026-10-23",
    related: ["entrances-and-map", "agra-to-fatehpur-sikri", "fatehpur-sikri-tickets", "where-is-fatehpur-sikri"],
    hi: {
      h1: "पार्किंग और बैटरी बस: गाड़ी कहाँ खड़ी करें",
      metaTitle: "फ़तेहपुर सीकरी पार्किंग और बैटरी बस: कहाँ उतरें और कैसे जाएँ",
      metaDescription:
        "फ़तेहपुर सीकरी पार्किंग: वाहन कहाँ खड़े करें, बैटरी/शटल बस से प्रवेश और पैदल मार्ग।",
      lead:
        "फ़तेहपुर सीकरी परिसर के नज़दीक सार्वजनिक पार्किंग उपलब्ध है। पार्किंग से स्मारक तक पहुँचने के लिए आम तौर पर बैटरी चालित शटल/बस या पैदल मार्ग का उपयोग होता है। पार्किंग शुल्क और शटल व्यवस्था यात्रा से पहले पुष्टि करें।",
      sections: [
        {
          heading: "वाहन पार्किंग",
          body:
            "परिसर के बाहर सरकारी/सार्वजनिक पार्किंग क्षेत्र है जहाँ कार और बस खड़ी की जा सकती हैं। पार्किंग शुल्क समय-समय पर बदलता है; आधिकारिक बोर्ड पर अंकित शुल्क ही मानें।",
        },
        {
          heading: "बैटरी / शटल बस",
          body:
            "पार्किंग से मुख्य प्रवेश द्वार तक पहुँचने के लिए बैटरी चालित वाहन या शटल बस का साधारणतः प्रबंधन होता है। इसका किराया और समय स्थानीय व्यवस्था पर निर्भर करता है — पहुँचने पर ही सटीक जानकारी लें।",
        },
        {
          heading: "पैदल मार्ग",
          body:
            "कुछ यात्री पार्किंग से प्रवेश द्वार तक पैदल भी चलना चुनते हैं। गर्मियों में पैदल चलना थकाऊ हो सकता है, इसलिए शटल का उपयोग करना बेहतर हो सकता है।",
        },
        {
          heading: "सुझाव",
          body:
            "सामान कम रखें और टिकट काउंटर पहले देख लें। वाहन पार्क करने के बाद स्मारक प्रवेश तक का समय शामिल करके यात्रा की योजना बनाएँ।",
        },
      ],
      faq: [
        ["क्या फ़तेहपुर सीकरी में पार्किंग है?", "हाँ, परिसर के बाहर सार्वजनिक पार्किंग।"],
        ["पार्किंग से अंदर कैसे जाएँ?", "बैटरी/शटल बस या पैदल मार्ग से।"],
        ["पार्किंग शुल्क कितना है?", "स्थानीय बोर्ड अनुसार; यात्रा पर पुष्टि करें।"],
      ],
    },
    en: {
      h1: "Parking and Battery Bus: Where to Park Your Vehicle",
      metaTitle: "Fatehpur Sikri Parking and Battery Bus: Where to Alight and How to Reach",
      metaDescription:
        "Fatehpur Sikri parking: where to park, shuttle/battery bus to the entrance and the walking route.",
      lead:
        "There is public parking near the Fatehpur Sikri complex. From the parking area to the monuments, a battery-operated shuttle/bus or a walking route is typically used. Confirm parking fees and shuttle arrangements before travel.",
      sections: [
        {
          heading: "Vehicle parking",
          body:
            "There is a government/public parking area outside the complex where cars and buses can be parked. Parking charges change from time to time; rely on the fee posted on the official board.",
        },
        {
          heading: "Battery / shuttle bus",
          body:
            "From parking to the main entrance, battery-operated vehicles or a shuttle bus are generally arranged. Their fare and timing depend on local arrangements — get exact details on arrival.",
        },
        {
          heading: "Walking route",
          body:
            "Some visitors choose to walk from parking to the entrance. In summer this can be tiring, so the shuttle may be preferable.",
        },
        {
          heading: "Tip",
          body:
            "Carry less luggage and check the ticket counter first. Plan your trip including the time from parking to monument entry.",
        },
      ],
      faq: [
        ["Is there parking at Fatehpur Sikri?", "Yes, public parking outside the complex."],
        ["How do I get inside from parking?", "By battery/shuttle bus or on foot."],
        ["What is the parking fee?", "As per the local board; confirm on visit."],
      ],
    },
  },
  {
    slug: "entrances-and-map",
    group: "visit",
    updated: "2026-10-23",
    related: ["agra-gate-and-city-gates", "parking-and-battery-bus", "buland-darwaza", "where-is-fatehpur-sikri"],
    hi: {
      h1: "प्रवेश द्वार और नक़्शा: मुख्य गेट और उनका अंतर",
      metaTitle: "फ़तेहपुर सीकरी प्रवेश द्वार और नक़्शा: आगरा गेट और बुलंद दरवाज़ा",
      metaDescription:
        "फ़तेहपुर सीकरी के प्रवेश द्वार: कौन सा गेट उपयोग करें, आगरा गेट और बुलंद दरवाज़ा में अंतर और नक़्शा।",
      lead:
        "फ़तेहपुर सीकरी के कई ऐतिहासिक द्वार हैं। पर्यटक आम तौर पर 'आगरा गेट' (Agra Gate) की ओर से आते हैं, जो मुख्य प्रवेश बिंदु है, जबकि बुलंद दरवाज़ा जामा मस्जिद का दक्षिणी प्रवेश द्वार है।",
      sections: [
        {
          heading: "आगरा गेट (मुख्य प्रवेश)",
          body:
            "आगरा गेट परिसर का मुख्य पर्यटक प्रवेश द्वार है और यहाँ टिकट काउंटर तथा पार्किंग से आने वाला मार्ग जुड़ता है। अधिकांश आगंतुक यहीं से प्रवेश करते हैं।",
        },
        {
          heading: "बुलंद दरवाज़ा",
          body:
            "बुलंद दरवाज़ा जामा मस्जिद का विशाल दक्षिणी प्रवेश द्वार है। यह स्मारक परिसर का सबसे प्रसिद्ध दृश्य है, लेकिन यह मुख्य टिकट प्रवेश नहीं है — इसे जामा मस्जिद परिसर के भीतर से देखा जाता है।",
        },
        {
          heading: "अन्य द्वार",
          body:
            "नगरी के चारों ओर कई और द्वार हैं जैसे दिल्ली गेट, बीरबल गेट, चौबुर्ज द्वार आदि। ये ऐतिहासिक महत्व के हैं; विस्तार 'आगरा गेट और नगर द्वार' पृष्ठ पर है।",
        },
        {
          heading: "नक़्शा और दिशा",
          body:
            "परिसर बड़ा है; आगरा गेट से अंदर आने पर पहले महल क्षेत्र और फिर ऊँचाई पर स्थित जामा मस्जिद/दरगाह क्षेत्र आता है। एक नक़्शा (map) साथ रखने से भ्रम नहीं होता।",
        },
      ],
      faq: [
        ["मुख्य प्रवेश द्वार कौन सा है?", "आगरा गेट, जहाँ टिकट काउंटर है।"],
        ["क्या बुलंद दरवाज़ा मुख्य प्रवेश है?", "नहीं, यह जामा मस्जिद का दक्षिणी द्वार है, मुख्य टिकट प्रवेश नहीं।"],
        ["क्या नक़्शा साथ रखना चाहिए?", "हाँ, परिसर बड़ा है, नक़्शा सहायक होता है।"],
      ],
    },
    en: {
      h1: "Entrances and Map: Main Gates and Their Difference",
      metaTitle: "Fatehpur Sikri Entrances and Map: Agra Gate and Buland Darwaza",
      metaDescription:
        "Entrances of Fatehpur Sikri: which gate to use, difference between Agra Gate and Buland Darwaza, and the map.",
      lead:
        "Fatehpur Sikri has several historic gates. Visitors generally come via the Agra Gate, the main entrance, while Buland Darwaza is the southern gateway to the Jama Masjid.",
      sections: [
        {
          heading: "Agra Gate (main entrance)",
          body:
            "The Agra Gate is the main tourist entrance to the complex and connects to the ticket counter and the route from parking. Most visitors enter here.",
        },
        {
          heading: "Buland Darwaza",
          body:
            "Buland Darwaza is the grand southern gateway of the Jama Masjid. It is the most famous view of the complex, but it is not the main ticketed entrance — it is viewed from inside the mosque precinct.",
        },
        {
          heading: "Other gates",
          body:
            "Around the city are several other gates such as the Delhi Gate, Birbal Gate and Chauburji. They are of historic importance; more on the 'Agra Gate and city gates' page.",
        },
        {
          heading: "Map and orientation",
          body:
            "The complex is large; entering from the Agra Gate you first reach the palace area and then the higher mosque/dargah area. Carrying a map helps avoid confusion.",
        },
      ],
      faq: [
        ["Which is the main entrance?", "The Agra Gate, where the ticket counter is."],
        ["Is Buland Darwaza the main entrance?", "No, it is the southern gateway of the Jama Masjid, not the ticketed entrance."],
        ["Should I keep a map?", "Yes, the complex is large and a map is helpful."],
      ],
    },
  },
  {
    slug: "best-time-to-visit",
    group: "visit",
    updated: "2026-10-23",
    related: ["how-long-to-visit", "fatehpur-sikri-timings", "where-is-fatehpur-sikri", "agra-fatehpur-sikri-day-trip"],
    hi: {
      h1: "फ़तेहपुर सीकरी घूमने का सबसे अच्छा समय",
      metaTitle: "फ़तेहपुर सीकरी जाने का सबसे अच्छा समय: मौसम और तापमान",
      metaDescription:
        "फ़तेहपुर सीकरी घूमने का सर्वोत्तम समय: मौसम, तापमान, सुबह/शाम की रोशनी और गर्मी से बचने के उपाय।",
      lead:
        "फ़तेहपुर सीकरी घूमने का सबसे अच्छा समय अक्टूबर से मार्च के बीच का ठंडा मौसम है। गर्मियों (अप्रैल–जून) में तापमान 40°C से ऊपर जा सकता है, इसलिए सुबह जल्दी या शाम को जाना बेहतर होता है।",
      sections: [
        {
          heading: "सर्वोत्तम मौसम (अक्टूबर–मार्च)",
          body:
            "सर्दियाँ और हल्की सर्दी (अक्टूबर से मार्च) घूमने के लिए आदर्श हैं। तापमान सुहावना रहता है और पैदल घूमना आरामदायक होता है।",
        },
        {
          heading: "गर्मियों से बचें",
          body:
            "अप्रैल से जून तक तापमान 40°C से अधिक हो सकता है और लू चल सकती है। इस मौसम में सुबह जल्दी (खुलने के समय) या शाम को ही घूमें और पर्याप्त पानी पिएँ।",
        },
        {
          heading: "मानसून (जुलाई–सितंबर)",
          body:
            "बारिश के मौसम में परिसर हरा-भरा लगता है, लेकिन कीचड़ और उमस हो सकती है। पत्थर की सतह फिसलन भी हो सकती है।",
        },
        {
          heading: "दिन के सर्वोत्तम घंटे",
          body:
            "सुबह की कोमल रोशनी फ़ोटोग्राफ़ी के लिए अच्छी होती है और शाम को बुलंद दरवाज़ा सुनहरा दिखता है। दोपहर की तेज़ धूप से बचें।",
        },
      ],
      faq: [
        ["फ़तेहपुर सीकरी जाने का सबसे अच्छा महीना कौन सा है?", "अक्टूबर से मार्च के बीच।"],
        ["क्या गर्मियों में जा सकते हैं?", "हाँ, लेकिन सुबह जल्दी या शाम को जाएँ और पानी पिएँ।"],
        ["बारिश के मौसम में कैसा रहता है?", "हरियाली अच्छी लगती है पर कीचड़ और उमस हो सकती है।"],
      ],
    },
    en: {
      h1: "Best Time to Visit Fatehpur Sikri",
      metaTitle: "Best Time to Visit Fatehpur Sikri: Weather and Temperature",
      metaDescription:
        "Best time to visit Fatehpur Sikri: weather, temperature, morning/evening light and avoiding the heat.",
      lead:
        "The best time to visit Fatehpur Sikri is the cool season from October to March. In summer (April–June) temperatures can exceed 40°C, so early morning or late afternoon visits are better.",
      sections: [
        {
          heading: "Best season (October–March)",
          body:
            "Winter and the mild cool months (October to March) are ideal for sightseeing. The temperature is pleasant and walking around is comfortable.",
        },
        {
          heading: "Avoid peak summer",
          body:
            "From April to June temperatures can exceed 40°C and hot winds may blow. In this season visit early morning (at opening) or late afternoon and drink plenty of water.",
        },
        {
          heading: "Monsoon (July–September)",
          body:
            "In the rainy season the complex looks green, but there can be mud and humidity. Stone surfaces may be slippery.",
        },
        {
          heading: "Best hours of the day",
          body:
            "Soft morning light is good for photography and in the evening Buland Darwaza glows golden. Avoid the harsh midday sun.",
        },
      ],
      faq: [
        ["Which is the best month to visit?", "Between October and March."],
        ["Can I visit in summer?", "Yes, but go early morning or late afternoon and drink water."],
        ["How is it in the rainy season?", "Greenery is nice but mud and humidity possible."],
      ],
    },
  },
  {
    slug: "how-long-to-visit",
    group: "visit",
    updated: "2026-10-23",
    related: ["best-time-to-visit", "fatehpur-sikri-2-hour-walk", "palace-complex-walking-route", "fatehpur-sikri-half-day-itinerary"],
    hi: {
      h1: "फ़तेहपुर सीकरी घूमने में कितना समय लगता है",
      metaTitle: "फ़तेहपुर सीकरी घूमने में कितना समय लगता है: 2 घंटे से आधा दिन",
      metaDescription:
        "फ़तेहपुर सीकरी घूमने में कितना समय लगता है: जल्दबाज़ी में 2 घंटे और गहराई से आधा दिन।",
      lead:
        "फ़तेहपुर सीकरी घूमने में कम से कम 2 घंटे और गहराई से देखने पर आधा दिन (4–5 घंटे) लग सकता है। समय आपकी रुचि और शारीरिक स्थिति पर निर्भर करता है।",
      sections: [
        {
          heading: "जल्दबाज़ी में (2 घंटे)",
          body:
            "यदि समय कम है तो बुलंद दरवाज़ा, जामा मस्जिद, सलीम चिश्ती दरगाह और पंच महल देखकर लगभग 2 घंटे में मुख्य आकर्षण कवर किए जा सकते हैं। विस्तृत योजना '2 घंटे की सैर' पृष्ठ पर है।",
        },
        {
          heading: "सामान्य दौरा (3–4 घंटे)",
          body:
            "महल क्षेत्र (दीवान-ए-आम, दीवान-ए-ख़ास, अनूप तालाब, जोधा बाई महल) और मस्जिद क्षेत्र दोनों को धीरे-धीरे देखने में 3–4 घंटे लगते हैं।",
        },
        {
          heading: "गहराई से (आधा दिन)",
          body:
            "सभी भवनों, छोटी जगहों और फ़ोटोग्राफ़ी के साथ आधा दिन (4–5 घंटे) आरामदायक रहता है। 'आधे दिन की योजना' पृष्ठ देखें।",
        },
        {
          heading: "सुझाव",
          body:
            "गर्मियों में दोपहर की गर्मी से बचने के लिए समय सीमित रखें। पानी और टोपी साथ रखें।",
        },
      ],
      faq: [
        ["क्या 2 घंटे पर्याप्त हैं?", "मुख्य आकर्षण के लिए हाँ, लेकिन सतही रहेगा।"],
        ["पूरा घूमने में कितना समय लगता है?", "गहराई से 4–5 घंटे (आधा दिन)।"],
        ["क्या एक दिन में आगरा के साथ संभव है?", "हाँ, लेकिन समय कम रहेगा (आगरा–फ़तेहपुर सीकरी दिन यात्रा पृष्ठ देखें)।"],
      ],
    },
    en: {
      h1: "How Long to Visit Fatehpur Sikri",
      metaTitle: "How Long to Visit Fatehpur Sikri: 2 Hours to Half a Day",
      metaDescription:
        "How long to visit Fatehpur Sikri: a rushed 2 hours vs a deep half-day visit.",
      lead:
        "A visit to Fatehpur Sikri can take at least 2 hours, and a thorough visit up to half a day (4–5 hours). The time depends on your interest and pace.",
      sections: [
        {
          heading: "In a rush (2 hours)",
          body:
            "If short on time, you can cover the main highlights — Buland Darwaza, Jama Masjid, the tomb of Salim Chishti and Panch Mahal — in about 2 hours. See the '2-hour walk' page for a plan.",
        },
        {
          heading: "Typical visit (3–4 hours)",
          body:
            "Seeing both the palace area (Diwan-i-Am, Diwan-i-Khas, Anup Talao, Jodha Bai palace) and the mosque area at a relaxed pace takes 3–4 hours.",
        },
        {
          heading: "In depth (half a day)",
          body:
            "With all monuments, smaller spots and photography, half a day (4–5 hours) is comfortable. See the 'half-day itinerary' page.",
        },
        {
          heading: "Tip",
          body:
            "In summer keep the time limited to avoid midday heat. Carry water and a hat.",
        },
      ],
      faq: [
        ["Are 2 hours enough?", "For the main highlights yes, but it will be superficial."],
        ["How long for a full visit?", "Thoroughly, 4–5 hours (half a day)."],
        ["Can it be done with Agra in one day?", "Yes, but time will be tight (see Agra–Fatehpur Sikri day trip)."],
      ],
    },
  },
  {
    slug: "licensed-guides-and-safety",
    group: "visit",
    updated: "2026-10-23",
    related: ["fatehpur-sikri-tickets", "entrances-and-map", "how-long-to-visit", "parking-and-battery-bus"],
    hi: {
      h1: "अधिकृत गाइड और सुरक्षा: शुल्क पुष्टि और सामान्य सावधानी",
      metaTitle: "फ़तेहपुर सीकरी गाइड और सुरक्षा: अधिकृत गाइड, शुल्क और सावधानी",
      metaDescription:
        "फ़तेहपुर सीकरी में गाइड: अधिकृत गाइड कैसे चुनें, शुल्क की पुष्टि करें और सामान्य यात्री सावधानियाँ।",
      lead:
        "फ़तेहपुर सीकरी में स्थानीय गाइड उपलब्ध होते हैं, लेकिन गाइड का शुल्क और पहचान यात्रा से पहले तय कर लें। यह एक गैर-आधिकारिक मार्गदर्शिका है; हम किसी विशिष्ट गाइड या दुकान की सिफ़ारिश नहीं करते।",
      sections: [
        {
          heading: "अधिकृत गाइड",
          body:
            "परिसर में पंजीकृत/अधिकृत गाइड (जिनके पास सरकारी पहचान हो) उपलब्ध हो सकते हैं। गाइड के शुल्क और समय को दौरे से पहले स्पष्ट कर लें और कोई लिखित/मौखिक समझौता कर लें।",
        },
        {
          heading: "शुल्क और 'कमीशन' से बचें",
          body:
            "कुछ गाइड या बिचौलिये दुकानों/काउंटर पर कमीशन के लिए ले जा सकते हैं। केवल अपनी रुचि के स्थान देखें और अनावश्यक खरीदारी से बचें। शुल्क का विवाद न हो, इसलिए पहले से तय करें।",
        },
        {
          heading: "सामान्य सुरक्षा",
          body:
            "मूल्यवान सामान साथ रखें, भीड़ में सावधान रहें और बच्चों पर नज़र रखें। परिसर बड़ा है, इसलिए मिलने का स्थान पहले तय कर लें।",
        },
        {
          heading: "स्वास्थ्य और मौसम",
          body:
            "गर्मियों में पानी, टोपी और सनस्क्रीन अनिवार्य है। धार्मिक क्षेत्र में जूते उतारने और शालीन वस्त्र का ध्यान रखें।",
        },
      ],
      faq: [
        ["क्या गाइड रखना ज़रूरी है?", "ज़रूरी नहीं, लेकिन इतिहास समझने में मदद मिलती है।"],
        ["गाइड का शुल्क कैसे तय करें?", "दौरे से पहले स्पष्ट शुल्क और समय तय करें।"],
        ["सुरक्षा के क्या उपाय हैं?", "सामान साथ रखें, भीड़ में सावधान रहें, मिलने का स्थान पहले तय करें।"],
      ],
    },
    en: {
      h1: "Licensed Guides and Safety: Confirm Fees and Basic Precautions",
      metaTitle: "Fatehpur Sikri Guides and Safety: Licensed Guides, Fees and Precautions",
      metaDescription:
        "Guides at Fatehpur Sikri: how to choose a licensed guide, confirm fees and general visitor precautions.",
      lead:
        "Local guides are available at Fatehpur Sikri, but agree on the guide's fee and identity before the tour. This is an unofficial guide and we do not recommend any specific guide or shop.",
      sections: [
        {
          heading: "Licensed guides",
          body:
            "Registered/licensed guides (with government identification) may be available at the complex. Clarify the guide's fee and duration before the tour and agree verbally or in writing.",
        },
        {
          heading: "Avoid fee and commission disputes",
          body:
            "Some guides or touts may take you to shops for commission. Visit only the places you are interested in and avoid unnecessary purchases. Set the fee in advance to avoid disputes.",
        },
        {
          heading: "General safety",
          body:
            "Keep valuables with you, be careful in crowds and watch children. The complex is large, so fix a meeting point in advance.",
        },
        {
          heading: "Health and weather",
          body:
            "In summer carry water, a hat and sunscreen. In the religious precinct remove shoes and dress modestly.",
        },
      ],
      faq: [
        ["Is a guide necessary?", "Not necessary, but it helps understand the history."],
        ["How to set the guide fee?", "Agree on a clear fee and duration before the tour."],
        ["What safety precautions?", "Keep belongings, be careful in crowds, fix a meeting point."],
      ],
    },
  },

  // ===== B. MONUMENTS (14) =====
  {
    slug: "buland-darwaza",
    group: "monuments",
    updated: "2026-10-23",
    related: ["jama-masjid-fatehpur-sikri", "salim-chishti-tomb", "entrances-and-map", "fort-or-historic-city"],
    hi: {
      h1: "बुलंद दरवाज़ा: ऊँचाई, निर्माण और इतिहास",
      metaTitle: "बुलंद दरवाज़ा फ़तेहपुर सीकरी: ऊँचाई, वास्तुकला और इतिहास",
      metaDescription:
        "बुलंद दरवाज़ा: फ़तेहपुर सीकरी का सबसे ऊँचा द्वार, इसकी ऊँचाई, निर्माण वर्ष और ऐतिहासिक पृष्ठभूमि।",
      lead:
        "बुलंद दरवाज़ा ('विजय द्वार') जामा मस्जिद का दक्षिणी प्रवेश द्वार है और फ़तेहपुर सीकरी का सबसे प्रसिद्ध स्मारक है। यह लाल बलुआ पत्थर और संगमरमर से बना है और लगभग 40 मीटर ऊँचा है।",
      sections: [
        {
          heading: "स्थान और ऊँचाई",
          body:
            "यह जामा मस्जिद के दक्षिणी छोर पर स्थित है और मस्जिद के स्तर से लगभग 40 मीटर ऊँचा उठता है (कुछ स्रोत 54 मीटर सम्पूर्ण ऊँचाई बताते हैं)। इसे चढ़ने के लिए 42 सीढ़ियाँ हैं। UNESCO और सरकारी पर्यटन पृष्ठों के बीच ऊँचाई के आँकड़ों में भिन्नता हो सकती है — सटीक मापदंड के अनुसार देखें।",
        },
        {
          heading: "निर्माण और इतिहास",
          body:
            "अकबर ने इसे गुजरात विजय (1573) की याद में बनवाया था। यह मुग़ल वास्तुकला का शानदार उदाहरण है और इसके ऊपर क़ुरान की आयतें अंकित हैं।",
        },
        {
          heading: "वास्तुकला विवरण",
          body:
            "इसका मुख्य तोरण 17.5 मीटर चौड़ा है और ऊपर एक गुंबद है। बाहरी सजावट में सफ़ेद और काले संगमरमर की पच्चीकारी (जाली काम) है।",
        },
        {
          heading: "जामा मस्जिद से संबंध",
          body:
            "यह दरवाज़ा जामा मस्जिद के परिसर का हिस्सा है; अंदर आने पर पहले यह विशाल द्वार और फिर प्रार्थना हॉल दिखता है।",
        },
        {
          heading: "यात्रा में स्थान",
          body:
            "अधिकांश यात्री इसे अपनी सैर का अंतिम या शीर्ष बिंदु बनाते हैं क्योंकि यह ऊँचाई पर है और पूरे परिसर का विहंगम दृश्य देता है।",
        },
      ],
      faq: [
        ["बुलंद दरवाज़ा कितना ऊँचा है?", "लगभग 40 मीटर (कुछ स्रोत 54 मीटर बताते हैं; मापदंड देखें)।"],
        ["इसे कब और क्यों बनवाया गया?", "अकबर ने 1573 में गुजरात विजय की याद में।"],
        ["क्या यह मुख्य प्रवेश द्वार है?", "नहीं, यह जामा मस्जिद का दक्षिणी द्वार है।"],
      ],
    },
    en: {
      h1: "Buland Darwaza: Height, Construction and History",
      metaTitle: "Buland Darwaza Fatehpur Sikri: Height, Architecture and History",
      metaDescription:
        "Buland Darwaza: the tallest gateway of Fatehpur Sikri, its height, year of construction and historical background.",
      lead:
        "Buland Darwaza ('Gate of Victory') is the southern entrance to the Jama Masjid and the most famous monument of Fatehpur Sikri. Built of red sandstone and marble, it rises about 40 metres.",
      sections: [
        {
          heading: "Location and height",
          body:
            "It stands at the southern end of the Jama Masjid and rises about 40 m above the mosque level (some sources cite 54 m total height). There are 42 steps to climb. Note that UNESCO and government tourism pages may differ on exact figures — check the stated basis.",
        },
        {
          heading: "Construction and history",
          body:
            "Akbar built it to commemorate the Gujarat victory of 1573. It is a superb example of Mughal architecture and bears inscriptions from the Quran above its arches.",
        },
        {
          heading: "Architectural detail",
          body:
            "Its central arch is 17.5 m wide and topped by a dome. The exterior decoration uses white and black marble inlay (pietra dura) work.",
        },
        {
          heading: "Relation to Jama Masjid",
          body:
            "The gateway is part of the Jama Masjid precinct; entering, you first see this grand gate and then the prayer hall.",
        },
        {
          heading: "Place in the visit",
          body:
            "Most visitors make this the climax of their walk because it is on high ground and offers a panoramic view of the whole complex.",
        },
      ],
      faq: [
        ["How tall is Buland Darwaza?", "About 40 m (some sources say 54 m; see the stated basis)."],
        ["When and why was it built?", "Akbar built it in 1573 to mark the Gujarat victory."],
        ["Is it the main entrance?", "No, it is the southern gateway of the Jama Masjid."],
      ],
    },
  },
  {
    slug: "jama-masjid-fatehpur-sikri",
    group: "monuments",
    updated: "2026-10-23",
    related: ["buland-darwaza", "salim-chishti-tomb", "fort-or-historic-city", "sufi-heritage-and-visitor-etiquette"],
    hi: {
      h1: "जामा मस्जिद, फ़तेहपुर सीकरी: वास्तुकला और प्रार्थना स्थल",
      metaTitle: "जामा मस्जिद फ़तेहपुर सीकरी: वास्तुकला, प्रांगण और इतिहास",
      metaDescription:
        "जामा मस्जिद फ़तेहपुर सीकरी: इसकी वास्तुकला, प्रार्थना हॉल, बुलंद दरवाज़ा और परिसर।",
      lead:
        "जामा मस्जिद फ़तेहपुर सीकरी की सबसे बड़ी मस्जिद है, जिसे अकबर ने 1571 के आसपास बनवाया था। इसमें विशाल प्रांगण, प्रार्थना हॉल और सलीम चिश्ती की दरगाह शामिल है।",
      sections: [
        {
          heading: "निर्माण और महत्व",
          body:
            "इसे अकबर ने 1571 के आसपास बनवाया और यह भारत की सबसे बड़ी मस्जिदों में से एक है। इसका नाम 'जामा' (शुक्रवार) मस्जिद के रूप में रखा गया, जहाँ सामूहिक नमाज़ होती थी।",
        },
        {
          heading: "प्रार्थना हॉल और स्तंभ",
          body:
            "प्रार्थना हॉल में 11 मेहराब हैं और स्तंभ लाल बलुआ पत्थर के हैं। मध्य मेहराब सबसे बड़ा है और इसमें पच्चीकारी की सजावट है।",
        },
        {
          heading: "बुलंद दरवाज़ा और दरगाह",
          body:
            "मस्जिद के दक्षिण में बुलंद दरवाज़ा है और प्रांगण में सलीम चिश्ती की सफ़ेद संगमरमरी दरगाह स्थित है।",
        },
        {
          heading: "देखने योग्य विवरण",
          body:
            "एक ऊँचा 'विजय स्तंभ' (चिह्न-स्तंभ) प्रांगण में खड़ा है। मेहराबों पर क़ुरान की आयतें और जाली काम देखने योग्य हैं।",
        },
        {
          heading: "स्थान और शिष्टाचार",
          body:
            "यह परिसर ऊँचाई पर है और आगरा गेट से ऊपर चढ़कर पहुँचा जाता है। धार्मिक स्थल होने के कारण जूते उतारना और शालीन वस्त्र अनिवार्य है।",
        },
      ],
      faq: [
        ["जामा मस्जिद कब बनी?", "लगभग 1571, अकबर के शासनकाल में।"],
        ["क्या इसमें सलीम चिश्ती की दरगाह है?", "हाँ, मस्जिद के प्रांगण में।"],
        ["क्या जूते उतारने होते हैं?", "हाँ, धार्मिक स्थल होने के कारण।"],
      ],
    },
    en: {
      h1: "Jama Masjid, Fatehpur Sikri: Architecture and Prayer Hall",
      metaTitle: "Jama Masjid Fatehpur Sikri: Architecture, Courtyard and History",
      metaDescription:
        "Jama Masjid Fatehpur Sikri: its architecture, prayer hall, Buland Darwaza and precinct.",
      lead:
        "The Jama Masjid is the largest mosque of Fatehpur Sikri, built by Akbar around 1571. It includes a vast courtyard, a prayer hall and the tomb of Salim Chishti.",
      sections: [
        {
          heading: "Construction and significance",
          body:
            "Built by Akbar around 1571, it is one of the largest mosques in India. It was the Friday mosque where congregational prayers were held.",
        },
        {
          heading: "Prayer hall and columns",
          body:
            "The prayer hall has 11 bays supported by red sandstone columns. The central bay is the largest and decorated with inlay work.",
        },
        {
          heading: "Buland Darwaza and dargah",
          body:
            "To the south of the mosque is Buland Darwaza, and within the courtyard stands the white marble tomb of Salim Chishti.",
        },
        {
          heading: "Details to observe",
          body:
            "A tall 'victory pillar' (symbolic column) stands in the courtyard. Quranic inscriptions and jali screens on the arches are worth seeing.",
        },
        {
          heading: "Place and etiquette",
          body:
            "The precinct is on high ground, reached by climbing up from the Agra Gate. As a religious site, removing shoes and modest dress are required.",
        },
      ],
      faq: [
        ["When was the Jama Masjid built?", "Around 1571, under Akbar."],
        ["Does it contain Salim Chishti's tomb?", "Yes, in the mosque courtyard."],
        ["Must shoes be removed?", "Yes, as it is a religious site."],
      ],
    },
  },
  {
    slug: "salim-chishti-tomb",
    group: "monuments",
    updated: "2026-10-23",
    related: ["jama-masjid-fatehpur-sikri", "sufi-heritage-and-visitor-etiquette", "buland-darwaza", "fort-or-historic-city"],
    hi: {
      h1: "सलीम चिश्ती की दरगाह: सफ़ेद संगमरमर और सूफ़ी विरासत",
      metaTitle: "सलीम चिश्ती की दरगाह फ़तेहपुर सीकरी: सफ़ेद संगमरमर और इतिहास",
      metaDescription:
        "सलीम चिश्ती की दरगाह: सफ़ेद संगमरमर की कब्र, सूफ़ी संत और वास्तुकला।",
      lead:
        "सलीम चिश्ती की दरगाह जामा मस्जिद के प्रांगण में स्थित एक सफ़ेद संगमरमरी मकबरा है। यह प्रसिद्ध सूफ़ी संत शेख़ सलीम चिश्ती (मृत्यु 1572) का है, जिनका अकबर की राजधानी बसाने में महत्वपूर्ण प्रभाव था।",
      sections: [
        {
          heading: "संत और इतिहास",
          body:
            "शेख़ सलीम चिश्ती एक सम्मानित सूफ़ी संत थे। किवदंती है कि उनके आशीर्वाद से अकबर को पुत्र (जहाँगीर) की प्राप्ति हुई, जिसके कारण अकबर ने यहाँ नगरी बसाई।",
        },
        {
          heading: "वास्तुकला",
          body:
            "यह मकबरा सफ़ेद संगमरमर का बना है और मुग़ल शाही मकबरों में सबसे सुंदर में से एक माना जाता है। जाली (जाली काम) और नक्काशी उत्कृष्ट है।",
        },
        {
          heading: "देखने योग्य विवरण",
          body:
            "मकबरे के चारों ओर बारीक जाली काम है और ऊपर छतरीदार छतें हैं। यहाँ माँगलिक मन्नतों (especially for children) का रिवाज़ प्रचलित है।",
        },
        {
          heading: "परिसर में स्थान",
          body:
            "यह दरगाह जामा मस्जिद के प्रांगण के बीच में स्थित है और बुलंद दरवाज़ा से आने पर दाईं ओर पड़ती है।",
        },
        {
          heading: "शिष्टाचार",
          body:
            "धार्मिक स्थल होने के कारण जूते उतारें, शालीन वस्त्र पहनें और शांति बनाए रखें।",
        },
      ],
      faq: [
        ["सलीम चिश्ती कौन थे?", "एक प्रसिद्ध सूफ़ी संत (मृत्यु 1572)।"],
        ["मकबरा किस पत्थर का है?", "सफ़ेद संगमरमर।"],
        ["क्या यह धार्मिक स्थल है?", "हाँ, शिष्टाचार के नियम लागू हैं।"],
      ],
    },
    en: {
      h1: "Tomb of Salim Chishti: White Marble and Sufi Heritage",
      metaTitle: "Tomb of Salim Chishti Fatehpur Sikri: White Marble and History",
      metaDescription:
        "Tomb of Salim Chishti: the white marble mausoleum, the Sufi saint and its architecture.",
      lead:
        "The tomb of Salim Chishti is a white marble mausoleum in the Jama Masjid courtyard. It belongs to the revered Sufi saint Sheikh Salim Chishti (d. 1572), whose influence was important in Akbar founding the capital here.",
      sections: [
        {
          heading: "The saint and history",
          body:
            "Sheikh Salim Chishti was a respected Sufi saint. Tradition holds that Akbar was blessed with a son (Jahangir) through his blessing, leading Akbar to found the city here.",
        },
        {
          heading: "Architecture",
          body:
            "The mausoleum is built of white marble and is considered among the finest Mughal royal tombs. The jali (lattice) screens and carving are exquisite.",
        },
        {
          heading: "Details to observe",
          body:
            "Intricate jali work surrounds the tomb and there are canopied chhatris above. A tradition of tying threads for vows (especially for children) is observed here.",
        },
        {
          heading: "Place in the precinct",
          body:
            "The dargah sits in the middle of the Jama Masjid courtyard and is on the right as you enter via Buland Darwaza.",
        },
        {
          heading: "Etiquette",
          body:
            "As a religious site, remove shoes, dress modestly and maintain quiet.",
        },
      ],
      faq: [
        ["Who was Salim Chishti?", "A famous Sufi saint (d. 1572)."],
        ["What stone is the tomb made of?", "White marble."],
        ["Is it a religious site?", "Yes, etiquette rules apply."],
      ],
    },
  },
  {
    slug: "panch-mahal",
    group: "monuments",
    updated: "2026-10-23",
    related: ["diwan-i-khas", "anup-talao", "fort-or-historic-city", "mughal-architecture-fatehpur-sikri"],
    hi: {
      h1: "पंच महल: पाँच मंज़िला महल और स्तंभ विन्यास",
      metaTitle: "पंच महल फ़तेहपुर सीकरी: पाँच मंज़िला वास्तुकला और स्तंभ",
      metaDescription:
        "पंच महल: पाँच मंज़िला पैलेस, स्तंभों की संख्या और वायु संचार डिज़ाइन।",
      lead:
        "पंच महल ('पाँच मंज़िला महल') फ़तेहपुर सीकरी का एक अनूठा पैलेस पवेलियन है जो ऊपर जाने पर धीरे-धीरे संकरा होता है। इसमें सैकड़ों स्तंभ हैं और यह वायु संचार के लिए डिजाइन किया गया था।",
      sections: [
        {
          heading: "संरचना",
          body:
            "यह पाँच मंज़िला है; नीचे का तल बड़ा है और ऊपर जाने पर छोटा होता जाता है, शीर्ष पर एक छतरीदार छत तक। यह एक खुला पवेलियन है, महल कक्ष नहीं।",
        },
        {
          heading: "स्तंभ और विन्यास",
          body:
            "इसमें लगभग 176 स्तंभ हैं जो अलग-अलग आकारों के हैं और एक-दूसरे को नहीं काटते। नीचे के तल खुले हैं जो हवा के आवागमन के लिए बनाए गए थे।",
        },
        {
          heading: "उपयोग",
          body:
            "माना जाता है कि यह शाही महिलाओं के विश्राम या वायुदूत (हवा लेने) के स्थान के रूप में प्रयुक्त होता था। कुछ इसे 'बादलों का महल' भी कहते हैं।",
        },
        {
          heading: "अनूप तालाब से संबंध",
          body:
            "यह अनूप तालाब (वर्गाकार जलाशय) के पास स्थित है और महल क्षेत्र की पहचान है।",
        },
        {
          heading: "स्थान",
          body:
            "यह महल क्षेत्र के मध्य में है और दीवान-ए-ख़ास के नज़दीक पड़ता है।",
        },
      ],
      faq: [
        ["पंच महल कितनी मंज़िल का है?", "पाँच मंज़िला, ऊपर से संकरा।"],
        ["इसमें कितने स्तंभ हैं?", "लगभग 176 स्तंभ।"],
        ["यह किस काम आता था?", "शाही विश्राम/वायु संचार पवेलियन।"],
      ],
    },
    en: {
      h1: "Panch Mahal: The Five-storey Palace and Pillared Design",
      metaTitle: "Panch Mahal Fatehpur Sikri: Five-storey Architecture and Columns",
      metaDescription:
        "Panch Mahal: the five-storey palace, number of columns and ventilation design.",
      lead:
        "Panch Mahal ('five-storey palace') is a unique palace pavilion at Fatehpur Sikri that tapers as it rises. It has scores of columns and was designed for air circulation.",
      sections: [
        {
          heading: "Structure",
          body:
            "It is five storeys; the lower storey is large and it narrows as it goes up to a chhatri (canopied) top. It is an open pavilion rather than enclosed rooms.",
        },
        {
          heading: "Columns and layout",
          body:
            "It has about 176 columns of varying shapes that do not intersect each other. The lower storeys are open, designed to let air flow through.",
        },
        {
          heading: "Use",
          body:
            "It is believed to have been used for the relaxation of royal women or as a breezeway (wind-catching) space. Some call it the 'palace of clouds'.",
        },
        {
          heading: "Relation to Anup Talao",
          body:
            "It stands near Anup Talao (a square tank) and is an identifier of the palace zone.",
        },
        {
          heading: "Location",
          body:
            "It is in the middle of the palace area and close to Diwan-i-Khas.",
        },
      ],
      faq: [
        ["How many storeys does Panch Mahal have?", "Five, tapering toward the top."],
        ["How many columns?", "About 176 columns."],
        ["What was it used for?", "Royal relaxation / breeze pavilion."],
      ],
    },
  },
  {
    slug: "diwan-i-khas",
    group: "monuments",
    updated: "2026-10-23",
    related: ["panch-mahal", "diwan-i-am", "fort-or-historic-city", "mughal-architecture-fatehpur-sikri"],
    hi: {
      h1: "दीवान-ए-ख़ास: केंद्रीय नक्काशीदार स्तंभ और ऊँचा मार्ग",
      metaTitle: "दीवान-ए-ख़ास फ़तेहपुर सीकरी: केंद्रीय स्तंभ और वास्तुकला",
      metaDescription:
        "दीवान-ए-ख़ास: निजी घाट छत, केंद्रीय नक्काशीदार स्तंभ और चार पुल।",
      lead:
        "दीवान-ए-ख़ास ('निजी घाट छत' या प्रवेश कक्ष) अकबर की निजी सभा का स्थान था। इसका मुख्य आकर्षण केंद्र में खड़ा एक विशाल नक्काशीदार स्तंभ है जिस पर एक विशाल छत (थान) टिकी थी।",
      sections: [
        {
          heading: "केंद्रीय स्तंभ",
          body:
            "मध्य में एक बहुभुज संगमरमरी स्तंभ है जिसमें सर्पाकार (spiral) सहारा है। इस पर अकबर का सिंहासन (थान) टिका था और चार पुलों/मार्गों से चारों दिशाओं के प्रमुखों तक पहुँचा जाता था।",
        },
        {
          heading: "संरचना",
          body:
            "यह एक चौकोर भवन है जिसके मध्य में खुला स्थान और चारों ओर छोटे कक्ष हैं। ऊपर की मंज़िल तक पत्थर की सीढ़ियाँ जाती हैं।",
        },
        {
          heading: "उपयोग",
          body:
            "यहाँ अकबर विशेषज्ञों, धर्मगुरुओं और राजदूतों से निजी वार्ता करते थे। इसे 'इबादत ख़ाना' (प्रार्थना भवन) के नज़दीक माना जाता है।",
        },
        {
          heading: "देखने योग्य",
          body:
            "स्तंभ की नक्काशी और ऊपर की खुली छत की अवधारणा अनूठी है। चारों पुलों के सिरे पर बैठने की व्यवस्था थी।",
        },
        {
          heading: "स्थान",
          body:
            "यह अनूप तालाब के पास और पंच महल के नज़दीक महल क्षेत्र में है।",
        },
      ],
      faq: [
        ["दीवान-ए-ख़ास का मुख्य क्या है?", "मध्य का विशाल नक्काशीदार स्तंभ और ऊँचा थान।"],
        ["इसका उपयोग किस लिए था?", "अकबर की निजी सभा और वार्ता।"],
        ["क्या पुल हैं?", "हाँ, चार पुल चारों दिशाओं के प्रमुखों तक जाते थे।"],
      ],
    },
    en: {
      h1: "Diwan-i-Khas: Central Carved Pillar and Raised Walkway",
      metaTitle: "Diwan-i-Khas Fatehpur Sikri: Central Pillar and Architecture",
      metaDescription:
        "Diwan-i-Khas: the private audience hall, central carved pillar and four bridges.",
      lead:
        "Diwan-i-Khas ('private audience hall') was Akbar's private court. Its highlight is a massive carved pillar in the centre supporting a large throne (throne platform).",
      sections: [
        {
          heading: "Central pillar",
          body:
            "In the centre stands a polygonal marble pillar with a spiral (serpentine) bracket support. Akbar's throne (throne platform) rested on it, and four bridges/walkways led to the four directions for the grandees.",
        },
        {
          heading: "Structure",
          body:
            "It is a square building with an open space in the middle and small chambers around. Stone stairs lead to the upper storey.",
        },
        {
          heading: "Use",
          body:
            "Akbar held private audiences with scholars, religious teachers and envoys here. It is associated with the nearby Ibadat Khana (House of Worship).",
        },
        {
          heading: "What to observe",
          body:
            "The carving of the pillar and the concept of the open upper platform are unique. At the four ends of the bridges there were seating arrangements.",
        },
        {
          heading: "Location",
          body:
            "It is in the palace area near Anup Talao and close to Panch Mahal.",
        },
      ],
      faq: [
        ["What is the main feature of Diwan-i-Khas?", "The massive central carved pillar and raised throne."],
        ["What was it used for?", "Akbar's private audience and discussion."],
        ["Are there bridges?", "Yes, four bridges led to the four directions."],
      ],
    },
  },
  {
    slug: "diwan-i-am",
    group: "monuments",
    updated: "2026-10-23",
    related:        ["diwan-i-khas", "fort-or-historic-city", "mughal-architecture-fatehpur-sikri", "palace-complex-walking-route"],
    hi: {
      h1: "दीवान-ए-आम: सार्वजनिक घाट छत और प्रशासन",
      metaTitle: "दीवान-ए-आम फ़तेहपुर सीकरी: सार्वजनिक सभा और वास्तुकला",
      metaDescription:
        "दीवान-ए-आम: सार्वजनिक घाट छत, 111 स्तंभ और साम्राज्यिक प्रशासन।",
      lead:
        "दीवान-ए-आम ('सार्वजनिक घाट छत') वह स्थान था जहाँ अकबर आम जनता और अधिकारियों से मिलते थे। यह एक लंबा हॉल है जिसमें सैकड़ों स्तंभ हैं।",
      sections: [
        {
          heading: "संरचना",
          body:
            "यह एक आयताकार हॉल है जिसमें लगभग 111 स्तंभ हैं जो ऊपर की छत को सहारा देते हैं। एक ओर अकबर के सिंहासन के लिए एक मंच था।",
        },
        {
          heading: "उपयोग",
          body:
            "यहाँ अकबर सार्वजनिक सुनवाई करते थे, शिकायतें सुनते थे और प्रशासनिक कार्य करते थे। यह साम्राज्य के दैनिक कामकाज का केंद्र था।",
        },
        {
          heading: "वास्तुकला",
          body:
            "स्तंभ लाल बलुआ पत्थर के हैं और छत लकड़ी/पत्थर की थी। स्तंभों की पंक्तियाँ हॉल को गलियारों में विभाजित करती हैं।",
        },
        {
          heading: "स्थान और संबंध",
          body:
            "यह महल क्षेत्र के दक्षिणी भाग में है और प्रवेश से पहले आता है। यह दीवान-ए-ख़ास का सार्वजनिक समकक्ष है।",
        },
        {
          heading: "देखने योग्य",
          body:
            "हॉल की विशालता और स्तंभों की विन्यास देखने योग्य है। मंच के स्थान को पहचाना जा सकता है।",
        },
      ],
      faq: [
        ["दीवान-ए-आम का उपयोग किस लिए था?", "आम जनता से मिलने और प्रशासन के लिए।"],
        ["इसमें कितने स्तंभ हैं?", "लगभग 111।"],
        ["क्या यह दीवान-ए-ख़ास से अलग है?", "हाँ, यह सार्वजनिक और ख़ास निजी सभा है।"],
      ],
    },
    en: {
      h1: "Diwan-i-Am: Public Audience Hall and Administration",
      metaTitle: "Diwan-i-Am Fatehpur Sikri: Public Audience and Architecture",
      metaDescription:
        "Diwan-i-Am: the public audience hall, 111 columns and imperial administration.",
      lead:
        "Diwan-i-Am ('public audience hall') was where Akbar met the general public and officials. It is a long hall with scores of columns.",
      sections: [
        {
          heading: "Structure",
          body:
            "It is a rectangular hall with about 111 columns supporting the upper roof. At one end was a platform for Akbar's throne.",
        },
        {
          heading: "Use",
          body:
            "Akbar held public hearings here, listened to grievances and conducted administration. It was the centre of the empire's daily work.",
        },
        {
          heading: "Architecture",
          body:
            "The columns are red sandstone and the roof was of wood/stone. Rows of columns divide the hall into aisles.",
        },
        {
          heading: "Location and relation",
          body:
            "It is in the southern part of the palace area and comes before the private quarters. It is the public counterpart of Diwan-i-Khas.",
        },
        {
          heading: "What to observe",
          body:
            "The vastness of the hall and the column layout are worth seeing. The throne platform location can be identified.",
        },
      ],
      faq: [
        ["What was Diwan-i-Am used for?", "Meeting the public and administration."],
        ["How many columns?", "About 111."],
        ["Is it different from Diwan-i-Khas?", "Yes, this is public; Diwan-i-Khas was private."],
      ],
    },
  },
  {
    slug: "jodha-bai-palace",
    group: "monuments",
    updated: "2026-10-23",
    related: ["birbal-palace", "diwan-i-am", "fort-or-historic-city", "mughal-architecture-fatehpur-sikri"],
    hi: {
      h1: "जोधा बाई महल: सबसे बड़ा निजी महल और वास्तुकला",
      metaTitle: "जोधा बाई महल फ़तेहपुर सीकरी: सबसे बड़ा महल और वास्तुकला",
      metaDescription:
        "जोधा बाई महल: सबसे बड़ा निजी महल, हिंदू वास्तुकला तत्व और इतिहास।",
      lead:
        "जोधा बाई महल फ़तेहपुर सीकरी का सबसे बड़ा और सबसे अच्छी स्थिति में संरक्षित निजी महल है। इसे अकबर की रानी (जोधा बाई/हिरा कुंवर) के निवास के रूप में जाना जाता है — हालाँकि ऐतिहासिक नामकरण पर कुछ मतभेद हैं।",
      sections: [
        {
          heading: "स्थिति और आकार",
          body:
            "यह महल क्षेत्र का सबसे बड़ा भवन है और अच्छी स्थिति में संरक्षित है। इसका एक बड़ा प्रांगण और कई कक्ष हैं।",
        },
        {
          heading: "वास्तुकला",
          body:
            "इसमें भारतीय (हिंदू/जैन) वास्तुकला के तत्व स्पष्ट दिखते हैं — पत्थर की जाली (जाली), खूंटियों वाले स्तंभ और मंदिर जैसी छत। यह मुग़ल और स्थानीय शैली के मिश्रण का उदाहरण है।",
        },
        {
          heading: "नामकरण पर नोट",
          body:
            "ऐतिहासिक रूप से इसे अकबर की हिंदू रानी का महल माना जाता है, लेकिन कुछ स्रोत इसका नाम भिन्न रखते हैं। 'पुष्ट' नामकरण और स्थानीय परंपरा के बीच अंतर को नोट करें।",
        },
        {
          heading: "स्थान",
          body:
            "यह महल क्षेत्र के पूर्वी भाग में है और बीरबल महल के पास है।",
        },
        {
          heading: "देखने योग्य",
          body:
            "प्रांगण, जाली काम और कक्षों की व्यवस्था देखने योग्य है। यह मुग़ल-हिंदू वास्तु मिश्रण का प्रतिनिधि भवन है।",
        },
      ],
      faq: [
        ["जोधा बाई महल कौन सा है?", "सबसे बड़ा निजी महल, रानी के निवास के रूप में जाना जाता है।"],
        ["इसमें कौन सी वास्तुकला है?", "मुग़ल + भारतीय (हिंदू/जैन) तत्व।"],
        ["क्या नाम पर मतभेद है?", "हाँ, ऐतिहासिक नामकरण पर कुछ मतभेद हैं।"],
      ],
    },
    en: {
      h1: "Jodha Bai Palace: The Largest Private Palace and Architecture",
      metaTitle: "Jodha Bai Palace Fatehpur Sikri: Largest Palace and Architecture",
      metaDescription:
        "Jodha Bai Palace: the largest private palace, Hindu architectural elements and history.",
      lead:
        "Jodha Bai's palace is the largest and best-preserved private palace at Fatehpur Sikri. It is known as the residence of one of Akbar's Hindu wives — though there is some debate over the historical naming.",
      sections: [
        {
          heading: "Condition and size",
          body:
            "It is the largest building in the palace area and is well preserved. It has a large courtyard and several chambers.",
        },
        {
          heading: "Architecture",
          body:
            "Clear elements of Indian (Hindu/Jain) architecture appear — stone jali screens, bracketed columns and temple-like roofs. It is an example of the Mughal and local style blend.",
        },
        {
          heading: "Note on naming",
          body:
            "Historically it is considered the palace of Akbar's Hindu queen, but some sources name it differently. Note the difference between confirmed naming and local tradition.",
        },
        {
          heading: "Location",
          body:
            "It is in the eastern part of the palace area and near Birbal's palace.",
        },
        {
          heading: "What to observe",
          body:
            "The courtyard, jali work and chamber layout are worth seeing. It is a representative building of the Mughal-Hindu architectural blend.",
        },
      ],
      faq: [
        ["Which is Jodha Bai's palace?", "The largest private palace, known as the queen's residence."],
        ["What architecture does it have?", "Mughal + Indian (Hindu/Jain) elements."],
        ["Is there debate about the name?", "Yes, some debate over historical naming."],
      ],
    },
  },
  {
    slug: "birbal-palace",
    group: "monuments",
    updated: "2026-10-23",
    related: ["jodha-bai-palace", "fort-or-historic-city", "mughal-architecture-fatehpur-sikri", "palace-complex-walking-route"],
    hi: {
      h1: "बीरबल महल: सजावटी भवन और उपयोग",
      metaTitle: "बीरबल महल फ़तेहपुर सीकरी: सजावट और वास्तुकला",
      metaDescription:
        "बीरबल महल: सजावटी पत्थर काम, स्थान और ऐतिहासिक उपयोग।",
      lead:
        "बीरबल महल एक छोटा लेकिन सुंदर सजावट वाला भवन है जो जोधा बाई महल के पास स्थित है। परंपरा में इसे अकबर के प्रसिद्ध मंत्री बीरबल के निवास के रूप में जाना जाता है, लेकिन ऐतिहासिक उपयोग पर मतभेद हो सकते हैं।",
      sections: [
        {
          heading: "सजावट",
          body:
            "इसमें बारीक पत्थर की नक्काशी और जाली काम है जो इसे परिसर के सबसे सुंदर भवनों में से एक बनाता है।",
        },
        {
          heading: "स्थान",
          body:
            "यह जोधा बाई महल के ठीक पास, महल क्षेत्र के पूर्वी भाग में है।",
        },
        {
          heading: "ऐतिहासिक उपयोग",
          body:
            "परंपरा में बीरबल (अकबर के प्रिय मंत्री) का निवास माना जाता है। कुछ इतिहासकार इसके वास्तविक उपयोग पर भिन्न राय रखते हैं — 'पुष्ट' उपयोग और परंपरा के बीच अंतर रखें।",
        },
        {
          heading: "देखने योग्य",
          body:
            "नक्काशीदार खिड़कियाँ और जाली काम देखने योग्य हैं। यह एक छोटा लेकिन फ़ोटोग्राफ़ी के लिए लोकप्रिय स्थान है।",
        },
      ],
      faq: [
        ["बीरबल महल किसका है?", "परंपरा में बीरबल का निवास माना जाता है।"],
        ["यह कहाँ है?", "जोधा बाई महल के पास।"],
        ["क्या इसमें सजावट है?", "हाँ, बारीक पत्थर नक्काशी और जाली।"],
      ],
    },
    en: {
      h1: "Birbal Palace: Ornate Building and Use",
      metaTitle: "Birbal Palace Fatehpur Sikri: Decoration and Architecture",
      metaDescription:
        "Birbal Palace: ornate stonework, location and historical use.",
      lead:
        "Birbal's palace is a small but beautifully decorated building near Jodha Bai's palace. Tradition holds it was the residence of Akbar's famous minister Birbal, though the historical use is debated.",
      sections: [
        {
          heading: "Decoration",
          body:
            "It has fine stone carving and jali work, making it one of the most beautiful buildings in the complex.",
        },
        {
          heading: "Location",
          body:
            "It is right next to Jodha Bai's palace, in the eastern part of the palace area.",
        },
        {
          heading: "Historical use",
          body:
            "Tradition calls it the residence of Birbal (Akbar's favoured minister). Some historians differ on its actual use — keep the difference between confirmed use and tradition.",
        },
        {
          heading: "What to observe",
          body:
            "The carved windows and jali work are worth seeing. It is a small but popular spot for photography.",
        },
      ],
      faq: [
        ["Whose is Birbal's palace?", "Tradition says it was Birbal's residence."],
        ["Where is it?", "Next to Jodha Bai's palace."],
        ["Is it decorated?", "Yes, fine stone carving and jali."],
      ],
    },
  },
  {
    slug: "anup-talao",
    group: "monuments",
    updated: "2026-10-23",
    related: ["panch-mahal", "diwan-i-khas", "fort-or-historic-city", "mughal-architecture-fatehpur-sikri"],
    hi: {
      h1: "अनूप तालाब: वर्गाकार जलाशय और शाही परिसर",
      metaTitle: "अनूप तालाब फ़तेहपुर सीकरी: वर्गाकार जलाशय और पुल",
      metaDescription:
        "अनूप तालाब: वर्गाकार जलाशय, केंद्रीय मंच और चार पुल।",
      lead:
        "अनूप तालाब एक वर्गाकार जलाशय (तालाब) है जो महल क्षेत्र के मध्य में स्थित है। इसके मध्य में एक छोटा मंच है जिस तक चार पत्थर के पुल जाते हैं।",
      sections: [
        {
          heading: "संरचना",
          body:
            "यह एक वर्गाकार जलाशय है जिसके बीचों-बीच एक छोटा मंच (platform) है। चार पुल मंच को किनारों से जोड़ते हैं।",
        },
        {
          heading: "शाही उपयोग",
          body:
            "यह जलाशय शाही परिसर की शोभा और जल आपूर्ति के लिए था। मंच पर संगीत या विश्राम की व्यवस्था हो सकती थी।",
        },
        {
          heading: "आसपास के भवन",
          body:
            "इसके चारों ओर पंच महल, दीवान-ए-ख़ास, ख़्वाबगाह और जोधा बाई महल जैसे महत्वपूर्ण भवन हैं। यह महल क्षेत्र का केंद्र है।",
        },
        {
          heading: "देखने योग्य",
          body:
            "जलाशय और मंच का सममित डिज़ाइन देखने योग्य है। शाम के समय यहाँ का दृश्य सुंदर होता है।",
        },
      ],
      faq: [
        ["अनूप तालाब क्या है?", "महल क्षेत्र का वर्गाकार जलाशय।"],
        ["मंच तक कैसे जाएँ?", "चार पत्थर पुलों से।"],
        ["यह कहाँ है?", "पंच महल और दीवान-ए-ख़ास के पास।"],
      ],
    },
    en: {
      h1: "Anup Talao: Square Tank and Royal Court",
      metaTitle: "Anup Talao Fatehpur Sikri: Square Tank and Bridges",
      metaDescription:
        "Anup Talao: a square tank, central platform and four bridges.",
      lead:
        "Anup Talao is a square water tank in the middle of the palace area. In its centre is a small platform reached by four stone bridges.",
      sections: [
        {
          heading: "Structure",
          body:
            "It is a square tank with a small central platform. Four bridges connect the platform to the edges.",
        },
        {
          heading: "Royal use",
          body:
            "The tank served the beauty and water supply of the royal precinct. The platform may have hosted music or relaxation.",
        },
        {
          heading: "Surrounding buildings",
          body:
            "Around it are important buildings such as Panch Mahal, Diwan-i-Khas, Khwabgah and Jodha Bai's palace. It is the centre of the palace zone.",
        },
        {
          heading: "What to observe",
          body:
            "The symmetric design of the tank and platform is worth seeing. In the evening the view here is beautiful.",
        },
      ],
      faq: [
        ["What is Anup Talao?", "A square tank in the palace area."],
        ["How to reach the platform?", "By four stone bridges."],
        ["Where is it?", "Near Panch Mahal and Diwan-i-Khas."],
      ],
    },
  },
  {
    slug: "turkish-sultanas-house",
    group: "monuments",
    updated: "2026-10-23",
    related: ["jodha-bai-palace", "birbal-palace", "fort-or-historic-city", "mughal-architecture-fatehpur-sikri"],
    hi: {
      h1: "तुर्की सुल्ताना का घर: पत्थर जाली और छोटा पवेलियन",
      metaTitle: "तुर्की सुल्ताना का घर फ़तेहपुर सीकरी: जाली और वास्तुकला",
      metaDescription:
        "तुर्की सुल्ताना का घर: पत्थर जाली काम, स्थान और वास्तुकला।",
      lead:
        "तुर्की सुल्ताना का घर (Turkish Sultana's House) एक छोटा लेकिन नाज़ुक पवेलियन है जो बारीक पत्थर जाली (jali) के लिए प्रसिद्ध है। परंपरा में इसे अकबर की तुर्की मूल की पत्नी/सुल्ताना का निवास माना जाता है।",
      sections: [
        {
          heading: "जाली काम",
          body:
            "इस भवन की सबसे विशेष बात इसकी बारीक पत्थर जाली है जो हवा और रोशनी देने के साथ-साथ निजता भी बनाए रखती थी। यह मुग़ल जाली कला का उत्कृष्ट उदाहरण है।",
        },
        {
          heading: "संरचना",
          body:
            "यह एक छोटा पवेलियन है जिसमें एक कक्ष और जालीदार खिड़कियाँ हैं। यह महल क्षेत्र के भीतर स्थित है।",
        },
        {
          heading: "नामकरण",
          body:
            "इसे 'तुर्की सुल्ताना' का घर कहा जाता है, लेकिन यह नाम परंपरा पर आधारित है; ऐतिहासिक रूप से निवासी की पहचान पर मतभेद हो सकते हैं।",
        },
        {
          heading: "स्थान",
          body:
            "यह जोधा बाई महल और बीरबल महल के समीप महल क्षेत्र के पूर्वी भाग में है।",
        },
      ],
      faq: [
        ["तुर्की सुल्ताना का घर क्यों प्रसिद्ध है?", "इसकी बारीक पत्थर जाली के लिए।"],
        ["यह कहाँ है?", "महल क्षेत्र में जोधा बाई महल के पास।"],
        ["क्या नाम पर मतभेद है?", "हाँ, नाम परंपरा पर आधारित है।"],
      ],
    },
    en: {
      h1: "Turkish Sultana's House: Stone Jali and Small Pavilion",
      metaTitle: "Turkish Sultana's House Fatehpur Sikri: Jali and Architecture",
      metaDescription:
        "Turkish Sultana's House: fine stone jali work, location and architecture.",
      lead:
        "The Turkish Sultana's House is a small but delicate pavilion famous for its intricate stone jali (lattice). Tradition holds it was the residence of one of Akbar's Turkish-origin wives.",
      sections: [
        {
          heading: "Jali work",
          body:
            "Its most special feature is the fine stone jali that provided air, light and privacy. It is an excellent example of Mughal jali art.",
        },
        {
          heading: "Structure",
          body:
            "It is a small pavilion with a chamber and jali windows, situated within the palace area.",
        },
        {
          heading: "Naming",
          body:
            "It is called the 'Turkish Sultana's house', but the name is traditional; historical identification of the resident may differ.",
        },
        {
          heading: "Location",
          body:
            "It is in the eastern palace area, near Jodha Bai's and Birbal's palaces.",
        },
      ],
      faq: [
        ["Why is the Turkish Sultana's House famous?", "For its fine stone jali."],
        ["Where is it?", "In the palace area near Jodha Bai's palace."],
        ["Is the name debated?", "Yes, the name is traditional."],
      ],
    },
  },
  {
    slug: "khwabgah-and-daulat-khana",
    group: "monuments",
    updated: "2026-10-23",
    related: ["anup-talao", "diwan-i-khas", "fort-or-historic-city", "mughal-architecture-fatehpur-sikri"],
    hi: {
      h1: "ख़्वाबगाह और दौलत ख़ाना: अकबर के निजी आवास",
      metaTitle: "ख़्वाबगाह और दौलत ख़ाना फ़तेहपुर सीकरी: अकबर के निजी कक्ष",
      metaDescription:
        "ख़्वाबगाह और दौलत ख़ाना: अकबर का निजी शयन कक्ष और निजी आवास क्षेत्र।",
      lead:
        "ख़्वाबगाह ('स्वप्न गृह' या निद्रा कक्ष) और दौलत ख़ाना ('सौभाग्य/राजकीय भवन') अकबर के निजी आवास का हिस्सा थे। ये महल क्षेत्र के भीतर, अनूप तालाब के पास स्थित हैं।",
      sections: [
        {
          heading: "ख़्वाबगाह",
          body:
            "यह अकबर का निजी शयन कक्ष (bedchamber) माना जाता है। यहाँ संगमरमर की जाली और ठंडी हवा के लिए डिज़ाइन दिखते हैं।",
        },
        {
          heading: "दौलत ख़ाना",
          body:
            "दौलत ख़ाना अकबर का निजी राजकीय भवन माना जाता है जहाँ विशेष अवसरों या विश्राम के लिए समय बिताया जाता था। इसका नाम 'दौलत' (सौभाग्य/संपत्ति) से जुड़ा है।",
        },
        {
          heading: "स्थान",
          body:
            "ये भवन अनूप तालाब और दीवान-ए-ख़ास के पास महल क्षेत्र के भीतर हैं।",
        },
        {
          heading: "देखने योग्य",
          body:
            "संगमरमर की जाली और खिड़कियों की व्यवस्था देखने योग्य है। ये अकबर के व्यक्तिगत जीवन से जुड़े स्थान हैं।",
        },
      ],
      faq: [
        ["ख़्वाबगाह क्या है?", "अकबर का निजी शयन कक्ष।"],
        ["दौलत ख़ाना क्या है?", "अकबर का निजी राजकीय भवन।"],
        ["ये कहाँ हैं?", "अनूप तालाब के पास महल क्षेत्र में।"],
      ],
    },
    en: {
      h1: "Khwabgah and Daulat Khana: Akbar's Private Apartments",
      metaTitle: "Khwabgah and Daulat Khana Fatehpur Sikri: Akbar's Private Chambers",
      metaDescription:
        "Khwabgah and Daulat Khana: Akbar's private bedchamber and private residential block.",
      lead:
        "Khwabgah ('house of dreams' or bedchamber) and Daulat Khana ('palace of fortune') were part of Akbar's private residence. They lie within the palace area near Anup Talao.",
      sections: [
        {
          heading: "Khwabgah",
          body:
            "It is considered Akbar's private bedchamber. Marble jali and design for cool air are visible here.",
        },
        {
          heading: "Daulat Khana",
          body:
            "Daulat Khana is considered Akbar's private royal building where he spent time on special occasions or rest. Its name relates to 'daulat' (fortune/wealth).",
        },
        {
          heading: "Location",
          body:
            "These buildings are inside the palace area near Anup Talao and Diwan-i-Khas.",
        },
        {
          heading: "What to observe",
          body:
            "The marble jali and window arrangement are worth seeing. These are places tied to Akbar's personal life.",
        },
      ],
      faq: [
        ["What is Khwabgah?", "Akbar's private bedchamber."],
        ["What is Daulat Khana?", "Akbar's private royal building."],
        ["Where are they?", "In the palace area near Anup Talao."],
      ],
    },
  },
  {
    slug: "hiran-minar",
    group: "monuments",
    updated: "2026-10-23",
    related: ["agra-gate-and-city-gates", "fort-or-historic-city", "naubat-khana", "entrances-and-map"],
    hi: {
      h1: "हीरण मीनार: हाथी दाँत और ऐतिहासिक उपयोग",
      metaTitle: "हीरण मीनार फ़तेहपुर सीकरी: वास्तुकला और इतिहास",
      metaDescription:
        "हीरण मीनार: अकबर के शिकार और अकबर के हाथी 'हीरण' की याद में बना स्तंभ।",
      lead:
        "हीरण मीनार ('हिरण/हाथी का स्तंभ') एक ऊँचा पत्थर स्तंभ है जिसके शीर्ष पर पत्थर के हाथी दाँत (tusks) लगे हैं। परंपरा में इसे अकबर के प्रिय हाथी 'हीरण' की याद में बनाया गया माना जाता है।",
      sections: [
        {
          heading: "संरचना",
          body:
            "यह एक ऊँचा स्तंभ है जिसके शीर्ष पर छह पत्थर के हाथी दाँत हैं। यह दिल्ली गेट के नज़दीक है।",
        },
        {
          heading: "इतिहास",
          body:
            "यह अकबर के प्रिय हाथी 'हीरण' की स्मृति में बनाया गया माना जाता है। कुछ विद्वान इसके उपयोग पर भिन्न राय रखते हैं।",
        },
        {
          heading: "स्थान",
          body:
            "यह नगरी के उत्तर-पूर्वी भाग में, दिल्ली गेट के समीप स्थित है।",
        },
        {
          heading: "देखने योग्य",
          body:
            "स्तंभ का आकार और शीर्ष पर हाथी दाँत देखने योग्य हैं। यह एक अनोखा स्मारक है।",
        },
      ],
      faq: [
        ["हीरण मीनार क्या है?", "ऊँचा स्तंभ जिसके शीर्ष पर हाथी दाँत हैं।"],
        ["यह किसकी याद में है?", "अकबर के हाथी 'हीरण' की याद में (परंपरा)।"],
        ["यह कहाँ है?", "दिल्ली गेट के पास।"],
      ],
    },
    en: {
      h1: "Hiran Minar: Elephant Tusks and Historical Use",
      metaTitle: "Hiran Minar Fatehpur Sikri: Architecture and History",
      metaDescription:
        "Hiran Minar: a tower built in memory of Akbar's elephant 'Hiran'.",
      lead:
        "Hiran Minar ('deer/elephant tower') is a tall stone pillar topped with stone elephant tusks. Tradition holds it was built in memory of Akbar's favourite elephant 'Hiran'.",
      sections: [
        {
          heading: "Structure",
          body:
            "It is a tall pillar topped with six stone elephant tusks. It is near the Delhi Gate.",
        },
        {
          heading: "History",
          body:
            "It is believed to have been built in memory of Akbar's favourite elephant 'Hiran'. Some scholars differ on its use.",
        },
        {
          heading: "Location",
          body:
            "It is in the north-eastern part of the city, close to the Delhi Gate.",
        },
        {
          heading: "What to observe",
          body:
            "The pillar's shape and the tusks on top are worth seeing. It is a unique monument.",
        },
      ],
      faq: [
        ["What is Hiran Minar?", "A tall pillar topped with elephant tusks."],
        ["Whose memory is it for?", "Akbar's elephant 'Hiran' (tradition)."],
        ["Where is it?", "Near the Delhi Gate."],
      ],
    },
  },
  {
    slug: "naubat-khana",
    group: "monuments",
    updated: "2026-10-23",
    related: ["agra-gate-and-city-gates", "diwan-i-am", "fort-or-historic-city", "entrances-and-map"],
    hi: {
      h1: "नौबत ख़ाना: नगाड़ा घर और शाही प्रवेश",
      metaTitle: "नौबत ख़ाना फ़तेहपुर सीकरी: नगाड़ा घर और वास्तुकला",
      metaDescription:
        "नौबत ख़ाना: नगाड़ा (नौबत) बजाने का स्थान और शाही प्रवेश द्वार के पास।",
      lead:
        "नौबत ख़ाना ('नगाड़ा घर' या संगीत-मंडप) वह स्थान था जहाँ शाही अवसरों पर नगाड़े (naubat) बजाए जाते थे। यह आम तौर पर महल के मुख्य प्रवेश के पास स्थित है।",
      sections: [
        {
          heading: "उपयोग",
          body:
            "यहाँ शाही प्रवेश, समारोहों और समय की सूचना के लिए नगाड़े बजाए जाते थे। यह दरबार की शुरुआत का संकेत था।",
        },
        {
          heading: "स्थान",
          body:
            "यह महल क्षेत्र के प्रवेश के पास, दीवान-ए-आम की ओर स्थित है।",
        },
        {
          heading: "वास्तुकला",
          body:
            "यह एक खुला मंडप है जहाँ नगाड़ों के लिए जगह बनी थी। छत और स्तंभ देखने योग्य हैं।",
        },
        {
          heading: "देखने योग्य",
          body:
            "इसका प्रवेश के पास होना और शाही समारोहों से जुड़ा महत्व देखने योग्य है।",
        },
      ],
      faq: [
        ["नौबत ख़ाना क्या है?", "नगाड़ा (नौबत) बजाने का स्थान।"],
        ["यह कहाँ है?", "महल प्रवेश के पास।"],
        ["इसका उपयोग क्या था?", "शाही समारोहों और समय-सूचना के लिए।"],
      ],
    },
    en: {
      h1: "Naubat Khana: Drum House and Imperial Entrance",
      metaTitle: "Naubat Khana Fatehpur Sikri: Drum House and Architecture",
      metaDescription:
        "Naubat Khana: where drums (naubat) were played, near the imperial entrance.",
      lead:
        "Naubat Khana ('drum house' or music pavilion) was where drums (naubat) were played on royal occasions. It is usually located near the main palace entrance.",
      sections: [
        {
          heading: "Use",
          body:
            "Drums were played here to announce royal arrivals, ceremonies and time. It signalled the start of court.",
        },
        {
          heading: "Location",
          body:
            "It is near the palace entrance, toward Diwan-i-Am.",
        },
        {
          heading: "Architecture",
          body:
            "It is an open pavilion where space was made for drummers. The roof and columns are worth seeing.",
        },
        {
          heading: "What to observe",
          body:
            "Its position near the entrance and its association with royal ceremonies are noteworthy.",
        },
      ],
      faq: [
        ["What is Naubat Khana?", "A place where drums (naubat) were played."],
        ["Where is it?", "Near the palace entrance."],
        ["What was it used for?", "Royal ceremonies and time signals."],
      ],
    },
  },
  {
    slug: "agra-gate-and-city-gates",
    group: "monuments",
    updated: "2026-10-23",
    related: ["entrances-and-map", "naubat-khana", "hiran-minar", "fort-or-historic-city"],
    hi: {
      h1: "आगरा गेट और नगर द्वार: प्रवेश और रक्षा",
      metaTitle: "आगरा गेट और नगर द्वार फ़तेहपुर सीकरी: ऐतिहासिक गेट",
      metaDescription:
        "आगरा गेट और अन्य नगर द्वार: मुख्य प्रवेश, दिल्ली गेट और शहर की प्राचीर।",
      lead:
        "फ़तेहपुर सीकरी के चारों ओर एक प्राचीर (दीवार) और कई द्वार हैं। आगरा गेट मुख्य पर्यटक प्रवेश है, जबकि दिल्ली गेट, बीरबल गेट और चौबुर्ज द्वार अन्य ऐतिहासिक प्रवेश हैं।",
      sections: [
        {
          heading: "आगरा गेट (मुख्य प्रवेश)",
          body:
            "यह नगरी का मुख्य द्वार है जहाँ से अधिकांश पर्यटक प्रवेश करते हैं। इसके पास टिकट काउंटर और पार्किंग मार्ग है।",
        },
        {
          heading: "दिल्ली गेट",
          body:
            "यह उत्तर-पूर्वी द्वार है और नगरी के मुख्य ऐतिहासिक प्रवेशों में से एक है। इसके पास हीरण मीनार स्थित है।",
        },
        {
          heading: "अन्य द्वार",
          body:
            "बीरबल गेट और चौबुर्ज द्वार जैसे अन्य द्वार भी नगरी की परिधि पर हैं और प्राचीर को जोड़ते हैं।",
        },
        {
          heading: "प्राचीर और रक्षा",
          body:
            "नगरी के चारों ओर लाल बलुआ पत्थर की प्राचीर है जो इसे 'क़िले' जैसा रूप देती है।",
        },
      ],
      faq: [
        ["मुख्य द्वार कौन सा है?", "आगरा गेट।"],
        ["दिल्ली गेट कहाँ है?", "उत्तर-पूर्व, हीरण मीनार के पास।"],
        ["क्या नगरी की दीवार है?", "हाँ, लाल बलुआ पत्थर की प्राचीर।"],
      ],
    },
    en: {
      h1: "Agra Gate and City Gates: Entrance and Defense",
      metaTitle: "Agra Gate and City Gates Fatehpur Sikri: Historic Gates",
      metaDescription:
        "Agra Gate and other city gates: main entrance, Delhi Gate and the city wall.",
      lead:
        "Fatehpur Sikri is enclosed by a wall and several gates. The Agra Gate is the main tourist entrance, while the Delhi Gate, Birbal Gate and Chauburji are other historic entrances.",
      sections: [
        {
          heading: "Agra Gate (main entrance)",
          body:
            "This is the main gate of the city, used by most visitors. Near it are the ticket counter and the route from parking.",
        },
        {
          heading: "Delhi Gate",
          body:
            "The north-eastern gate is one of the principal historic entrances. The Hiran Minar is nearby.",
        },
        {
          heading: "Other gates",
          body:
            "Other gates such as Birbal Gate and Chauburji also lie on the city perimeter and connect the wall.",
        },
        {
          heading: "Wall and defense",
          body:
            "A red sandstone wall runs around the city, giving it a 'fort'-like appearance.",
        },
      ],
      faq: [
        ["Which is the main gate?", "The Agra Gate."],
        ["Where is the Delhi Gate?", "North-east, near Hiran Minar."],
        ["Is there a city wall?", "Yes, a red sandstone wall."],
      ],
    },
  },

  // ===== C. HISTORY & CULTURE (6) =====
  {
    slug: "why-fatehpur-sikri-was-abandoned",
    group: "history",
    updated: "2026-10-23",
    related: ["history-of-fatehpur-sikri", "water-management-fatehpur-sikri", "fort-or-historic-city", "fatehpur-sikri-unesco-heritage"],
    hi: {
      h1: "फ़तेहपुर सीकरी को क्यों छोड़ा गया: जल और राजनीति",
      metaTitle: "फ़तेहपुर सीकरी को क्यों छोड़ा गया: जल संकट और राजनीति",
      metaDescription:
        "फ़तेहपुर सीकरी को क्यों छोड़ा गया: जल आपूर्ति समस्या और लाहौर स्थानांतरण — दोनों स्रोतों का मिलान।",
      lead:
        "फ़तेहपुर सीकरी को छोड़े जाने के दो प्रमुख कारण बताए जाते हैं: (1) जल आपूर्ति की कमी, और (2) राजनीतिक कारण — अकबर का दरबार उत्तर-पश्चिम सीमांत प्रशासन के लिए लाहौर ले जाना। विभिन्न स्रोतों में इनमें से किसी एक पर अधिक ज़ोर दिया गया है।",
      sections: [
        {
          heading: "जल आपूर्ति का मुद्दा",
          body:
            "कुछ सरकारी पर्यटन पृष्ठ जल की कमी (water shortage) को छोड़े जाने का कारण बताते हैं। यहाँ पेयजल और कृषि के लिए जल का प्रबंधन चुनौतीपूर्ण था।",
        },
        {
          heading: "राजनीतिक कारण (ASI का नज़रिया)",
          body:
            "ASI (Archaeological Survey of India) जैसे स्रोत राजनीतिक परिस्थितियों और 1585 में लाहौर (पंजाब/उत्तर-पश्चिम सीमांत के निकट) स्थानांतरण पर बल देते हैं।",
        },
        {
          heading: "स्रोतों का मिलान",
          body:
            "विभिन्न स्रोत एक ही कारण पर सहमत नहीं हैं। सटीक कारण विवादास्पद हो सकता है; इस पृष्ठ पर हम कई व्याख्याएँ प्रस्तुत करते हैं, न कि कोई एक निष्कर्ष।",
        },
        {
          heading: "बाद का परित्याग",
          body:
            "राजधानी जाने के बाद भी कुछ समय तक उपयोग होता रहा, लेकिन धीरे-धीरे यह परित्यक्त हो गया।",
        },
      ],
      faq: [
        ["क्या जल कमी कारण थी?", "कुछ स्रोत ऐसा मानते हैं, लेकिन यह विवादित है।"],
        ["क्या राजनीति कारण थी?", "हाँ, लाहौर स्थानांतरण एक प्रमुख कारण माना जाता है।"],
        ["क्या कारण निश्चित है?", "नहीं, स्रोत भिन्न व्याख्या करते हैं।"],
      ],
    },
    en: {
      h1: "Why Fatehpur Sikri Was Abandoned: Water and Politics",
      metaTitle: "Why Was Fatehpur Sikri Abandoned: Water Crisis and Politics",
      metaDescription:
        "Why was Fatehpur Sikri abandoned: water supply problem and the move to Lahore — comparing sources.",
      lead:
        "Two main reasons are given for the abandonment of Fatehpur Sikri: (1) water supply shortage, and (2) political reasons — Akbar moving the court to Lahore for north-western frontier administration. Different sources emphasise one or the other.",
      sections: [
        {
          heading: "The water supply issue",
          body:
            "Some government tourism pages cite a water shortage as the reason for abandonment. Providing drinking and agricultural water here was challenging.",
        },
        {
          heading: "Political reasons (ASI view)",
          body:
            "Sources such as the ASI (Archaeological Survey of India) emphasise political circumstances and the 1585 move to Lahore (closer to the Punjab/north-western frontier).",
        },
        {
          heading: "Comparing sources",
          body:
            "Different sources do not agree on a single cause. The exact reason can be debated; this page presents several interpretations rather than one conclusion.",
        },
        {
          heading: "Later desertion",
          body:
            "After the capital moved, it remained in use for a while but gradually fell into disuse.",
        },
      ],
      faq: [
        ["Was water shortage the cause?", "Some sources say so, but it is debated."],
        ["Was politics the cause?", "Yes, the move to Lahore is considered a major cause."],
        ["Is the cause certain?", "No, sources offer differing interpretations."],
      ],
    },
  },
  {
    slug: "fatehpur-sikri-unesco-heritage",
    group: "history",
    updated: "2026-10-23",
    related: ["fort-or-historic-city", "why-fatehpur-sikri-was-abandoned", "mughal-architecture-fatehpur-sikri", "history-of-fatehpur-sikri"],
    hi: {
      h1: "फ़तेहपुर सीकरी यूनेस्को विश्व धरोहर (1986)",
      metaTitle: "फ़तेहपुर सीकरी यूनेस्को विश्व धरोहर: 1986 और चयन मापदंड",
      metaDescription:
        "फ़तेहपुर सीकरी 1986 में यूनेस्को विश्व धरोहर बना: चयन मापदंड और महत्व।",
      lead:
        "फ़तेहपुर सीकरी को 1986 में यूनेस्को विश्व धरोहर स्थल (World Heritage Site) घोषित किया गया। इसे मुग़ल वास्तुकला और धार्मिक सहिष्णुता के प्रमाण के रूप में मापदंड (iii) और (iv) के तहत चुना गया।",
      sections: [
        {
          heading: "1986 में सूचीबद्ध",
          body:
            "यूनेस्को ने 1986 में फ़तेहपुर सीकरी को विश्व धरोहर स्थल के रूप में सूचीबद्ध किया।",
        },
        {
          heading: "चयन मापदंड",
          body:
            "इसे मानव की रचनात्मक प्रतिभा के असाधारण साक्ष्य (मापदंड iii) और वास्तुकला के प्रकार के उत्कृष्ट उदाहरण (मापदंड iv) के रूप में मान्यता मिली।",
        },
        {
          heading: "महत्व",
          body:
            "यह मुग़ल साम्राज्य की कला, धार्मिक सहिष्णुता और नियोजन का शक्तिशाली प्रमाण है। यह भारत के सबसे सुरक्षित मुग़ल स्मारकों में से एक है।",
        },
        {
          heading: "स्रोत",
          body:
            "अधिक जानकारी के लिए यूनेस्को विश्व धरोहर केंद्र और ASI की आधिकारिक सामग्री देखें।",
        },
      ],
      faq: [
        ["फ़तेहपुर सीकरी कब यूनेस्को धरोहर बना?", "1986 में।"],
        ["किन मापदंडों के तहत?", "मापदंड (iii) और (iv)।"],
        ["यह क्यों महत्वपूर्ण है?", "मुग़ल वास्तुकला और सहिष्णुता का प्रमाण।"],
      ],
    },
    en: {
      h1: "Fatehpur Sikri UNESCO World Heritage (1986)",
      metaTitle: "Fatehpur Sikri UNESCO World Heritage: 1986 and Criteria",
      metaDescription:
        "Fatehpur Sikri became a UNESCO World Heritage Site in 1986: criteria and significance.",
      lead:
        "Fatehpur Sikri was inscribed as a UNESCO World Heritage Site in 1986. It was chosen under criteria (iii) and (iv) as evidence of Mughal architecture and religious tolerance.",
      sections: [
        {
          heading: "Inscribed in 1986",
          body:
            "UNESCO inscribed Fatehpur Sikri as a World Heritage Site in 1986.",
        },
        {
          heading: "Selection criteria",
          body:
            "It was recognised as an exceptional testimony of human creative genius (criterion iii) and an outstanding example of a type of architecture (criterion iv).",
        },
        {
          heading: "Significance",
          body:
            "It is powerful evidence of Mughal imperial art, religious tolerance and planning. It is one of India's best-preserved Mughal monuments.",
        },
        {
          heading: "Source",
          body:
            "For more, see the UNESCO World Heritage Centre and official ASI material.",
        },
      ],
      faq: [
        ["When did it become a UNESCO site?", "In 1986."],
        ["Under which criteria?", "Criteria (iii) and (iv)."],
        ["Why is it significant?", "Evidence of Mughal architecture and tolerance."],
      ],
    },
  },
  {
    slug: "mughal-architecture-fatehpur-sikri",
    group: "history",
    updated: "2026-10-23",
    related: ["fort-or-historic-city", "jodha-bai-palace", "buland-darwaza", "fatehpur-sikri-unesco-heritage"],
    hi: {
      h1: "फ़तेहपुर सीकरी की मुग़ल वास्तुकला: भारतीय और फ़ारसी मिश्रण",
      metaTitle: "फ़तेहपुर सीकरी की मुग़ल वास्तुकला: भारतीय और फ़ारसी तत्व",
      metaDescription:
        "फ़तेहपुर सीकरी की वास्तुकला: स्थानीय भारतीय और फ़ारसी/तैमूरी तत्वों का मिश्रण।",
      lead:
        "फ़तेहपुर सीकरी की वास्तुकला स्थानीय भारतीय (हिंदू/जैन) और फ़ारसी/तैमूरी (Persian/Timurid) तत्वों का मिश्रण है। यह अकबर के धार्मिक सहिष्णु दृष्टिकोण का भी प्रतिबिंब है।",
      sections: [
        {
          heading: "भारतीय तत्व",
          body:
            "जोधा बाई महल और बीरबल महल में हिंदू/जैन शैली के तत्व — पत्थर जाली, खूंटीदार स्तंभ और मंदिर जैसी छतें — स्पष्ट दिखते हैं।",
        },
        {
          heading: "फ़ारसी/तैमूरी तत्व",
          body:
            "बुलंद दरवाज़ा और जामा मस्जिद में फ़ारसी/तैमूरी वास्तुकला के तत्व — ऊँचे तोरण, गुंबद और पच्चीकारी — दिखते हैं।",
        },
        {
          heading: "मिश्रण की विशेषता",
          body:
            "लाल बलुआ पत्थर के एक ही स्वरूप ने पूरे परिसर को एकीकृत रूप दिया। विभिन्न परंपराओं का यह सामंजस्य अद्वितीय है।",
        },
        {
          heading: "धार्मिक सहिष्णुता",
          body:
            "मस्जिद, दरगाह और हिंदू-शैली महलों का साथ-साथ होना अकबर के धार्मिक सहिष्णु दृष्टिकोण को दर्शाता है।",
        },
      ],
      faq: [
        ["फ़तेहपुर सीकरी की वास्तुकला कैसी है?", "भारतीय + फ़ारसी/तैमूरी मिश्रण।"],
        ["कौन से भारतीय तत्व हैं?", "जाली, खूंटीदार स्तंभ, मंदिर जैसी छतें।"],
        ["क्या यह सहिष्णुता दिखाता है?", "हाँ, मस्जिद और हिंदू-शैली भवन साथ हैं।"],
      ],
    },
    en: {
      h1: "Mughal Architecture of Fatehpur Sikri: Indian and Persian Blend",
      metaTitle: "Fatehpur Sikri Mughal Architecture: Indian and Persian Elements",
      metaDescription:
        "Architecture of Fatehpur Sikri: a blend of local Indian and Persian/Timurid elements.",
      lead:
        "The architecture of Fatehpur Sikri blends local Indian (Hindu/Jain) and Persian/Timurid elements. It also reflects Akbar's religiously tolerant outlook.",
      sections: [
        {
          heading: "Indian elements",
          body:
            "In Jodha Bai's and Birbal's palaces, Hindu/Jain style elements — stone jali, bracketed columns and temple-like roofs — are clearly visible.",
        },
        {
          heading: "Persian/Timurid elements",
          body:
            "In Buland Darwaza and the Jama Masjid, Persian/Timurid elements — tall arches, domes and pietra-dura inlay — appear.",
        },
        {
          heading: "Feature of the blend",
          body:
            "A single idiom of red sandstone gave the whole complex a unified form. The harmony of different traditions is unique.",
        },
        {
          heading: "Religious tolerance",
          body:
            "The mosque, dargah and Hindu-style palaces standing together reflect Akbar's tolerant vision.",
        },
      ],
      faq: [
        ["What is the architecture like?", "Indian + Persian/Timurid blend."],
        ["Which are the Indian elements?", "Jali, bracketed columns, temple-like roofs."],
        ["Does it show tolerance?", "Yes, mosque and Hindu-style buildings coexist."],
      ],
    },
  },
  {
    slug: "water-management-fatehpur-sikri",
    group: "history",
    updated: "2026-10-23",
    related: ["why-fatehpur-sikri-was-abandoned", "anup-talao", "fort-or-historic-city", "history-of-fatehpur-sikri"],
    hi: {
      h1: "फ़तेहपुर सीकरी का जल प्रबंधन: तालाब और बावली",
      metaTitle: "फ़तेहपुर सीकरी का जल प्रबंधन: जलाशय, बावली और निकास",
      metaDescription:
        "फ़तेहपुर सीकरी का जल प्रबंधन: ऐतिहासिक जलाशय, बावली और निकास प्रणाली।",
      lead:
        "फ़तेहपुर सीकरी एक शुष्क क्षेत्र में स्थित है, इसलिए जल प्रबंधन महत्वपूर्ण था। यहाँ जलाशय (तालाब), बावली (stepwell) और निकास की व्यवस्था थी। जल आपूर्ति का मुद्दा छोड़े जाने की चर्चा का भी हिस्सा है।",
      sections: [
        {
          heading: "जलाशय और तालाब",
          body:
            "अनूप तालाब जैसे वर्गाकार जलाशय जल संग्रह के लिए थे। नगरी के आसपास कृत्रिम जलाशय भी बनाए गए थे।",
        },
        {
          heading: "बावली (stepwell)",
          body: "कुछ स्रोत नगरी के पास बावली (सीढ़ीदार कुआँ) का उल्लेख करते हैं जो भूमिगत जल तक पहुँच के लिए थी।",
        },
        {
          heading: "निकास और संरक्षण",
          body:
            "वर्षा जल के संग्रह और निकास के लिए ढलान और नालियों की व्यवस्था थी ताकि जल भंडारण सुरक्षित रहे।",
        },
        {
          heading: "छोड़े जाने से संबंध",
          body:
            "जल की कमी (water shortage) छोड़े जाने के कारणों में से एक बताई जाती है, हालाँकि यह विवादित है (अलग पृष्ठ देखें)।",
        },
      ],
      faq: [
        ["फ़तेहपुर सीकरी में जल प्रबंधन कैसा था?", "जलाशय, बावली और निकास प्रणाली।"],
        ["क्या जल कमी कारण थी?", "कुछ स्रोत मानते हैं, लेकिन विवादित।"],
        ["क्या बावली थी?", "हाँ, स्रोतों में उल्लेख है।"],
      ],
    },
    en: {
      h1: "Water Management at Fatehpur Sikri: Tanks and Baoli",
      metaTitle: "Fatehpur Sikri Water Management: Reservoirs, Baoli and Drainage",
      metaDescription:
        "Water management at Fatehpur Sikri: historic reservoirs, stepwell and drainage.",
      lead:
        "Fatehpur Sikri lies in a dry area, so water management was important. There were reservoirs (tanks), a baoli (stepwell) and a drainage system. Water supply is also part of the abandonment discussion.",
      sections: [
        {
          heading: "Tanks and reservoirs",
          body:
            "Square reservoirs like Anup Talao were for water storage. Artificial reservoirs were also built around the city.",
        },
        {
          heading: "Baoli (stepwell)",
          body:
            "Some sources mention a baoli (stepped well) near the city to reach groundwater.",
        },
        {
          heading: "Drainage and conservation",
          body:
            "Slopes and drains were arranged for rainwater harvesting and drainage so that storage stayed safe.",
        },
        {
          heading: "Relation to abandonment",
          body:
            "Water shortage is cited as one reason for abandonment, though it is debated (see separate page).",
        },
      ],
      faq: [
        ["What was water management like?", "Reservoirs, baoli and drainage."],
        ["Was water shortage a cause?", "Some sources say so, but debated."],
        ["Was there a baoli?", "Yes, mentioned in sources."],
      ],
    },
  },
  {
    slug: "sufi-heritage-and-visitor-etiquette",
    group: "history",
    updated: "2026-10-23",
    related: ["salim-chishti-tomb", "jama-masjid-fatehpur-sikri", "akbar-religious-dialogues", "fort-or-historic-city"],
    hi: {
      h1: "सूफ़ी विरासत और अभ्यागत शिष्टाचार",
      metaTitle: "फ़तेहपुर सीकरी सूफ़ी विरासत और शिष्टाचार: दरगाह में क्या करें",
      metaDescription:
        "फ़तेहपुर सीकरी की सूफ़ी विरासत और अभ्यागत शिष्टाचार: दरगाह में व्यवहार।",
      lead:
        "फ़तेहपुर सीकरी सूफ़ी संत सलीम चिश्ती की विरासत का केंद्र है। जामा मस्जिद और दरगाह धार्मिक स्थल हैं, इसलिए यहाँ शालीन व्यवहार और शिष्टाचार आवश्यक है।",
      sections: [
        {
          heading: "सूफ़ी विरासत",
          body:
            "सलीम चिश्ती चिश्ती सिलसिले (सूफ़ी परंपरा) के संत थे। उनकी दरगाह आज भी धार्मिक आस्था का केंद्र है।",
        },
        {
          heading: "मंदिर/दरगाह का शिष्टाचार",
          body:
            "धार्मिक क्षेत्र में जूते उतारें, शालीन वस्त्र पहनें और शांति बनाए रखें। महिलाओं को सिर ढकने की परंपरा का पालन करना उचित हो सकता है।",
        },
        {
          heading: "फ़ोटोग्राफ़ी",
          body:
            "प्रार्थना के समय या दरगाह के भीतर फ़ोटोग्राफ़ी से पहले स्थानीय नियमों का पालन करें।",
        },
        {
          heading: "सामान्य सुझाव",
          body:
            "धार्मिक स्थल का सम्मान करें और अनावश्यक शोर न करें।",
        },
      ],
      faq: [
        ["फ़तेहपुर सीकरी सूफ़ी विरासत क्यों है?", "सलीम चिश्ती की दरगाह के कारण।"],
        ["दरगाह में क्या शिष्टाचार है?", "जूते उतारें, शालीन वस्त्र, शांति।"],
        ["क्या फ़ोटो ले सकते हैं?", "नियमों का पालन करें, प्रार्थना समय सावधान।"],
      ],
    },
    en: {
      h1: "Sufi Heritage and Visitor Etiquette",
      metaTitle: "Fatehpur Sikri Sufi Heritage and Etiquette: What to Do at the Dargah",
      metaDescription:
        "Sufi heritage of Fatehpur Sikri and visitor etiquette: behaviour at the dargah.",
      lead:
        "Fatehpur Sikri is a centre of the Sufi saint Salim Chishti's heritage. The Jama Masjid and dargah are religious sites, so modest behaviour and etiquette are required.",
      sections: [
        {
          heading: "Sufi heritage",
          body:
            "Salim Chishti was a saint of the Chishti order (Sufi tradition). His dargah remains a centre of faith.",
        },
        {
          heading: "Dargah/mosque etiquette",
          body:
            "In the religious precinct remove shoes, dress modestly and keep quiet. Women may observe the tradition of covering the head.",
        },
        {
          heading: "Photography",
          body:
            "Follow local rules before photographing inside the dargah or during prayers.",
        },
        {
          heading: "General tips",
          body:
            "Respect the religious site and avoid unnecessary noise.",
        },
      ],
      faq: [
        ["Why is Fatehpur Sikri Sufi heritage?", "Because of Salim Chishti's dargah."],
        ["What is dargah etiquette?", "Remove shoes, modest dress, quiet."],
        ["Can I take photos?", "Follow rules; be careful during prayers."],
      ],
    },
  },
  {
    slug: "akbar-religious-dialogues",
    group: "history",
    updated: "2026-10-23",
    related: ["sufi-heritage-and-visitor-etiquette", "history-of-fatehpur-sikri", "diwan-i-khas", "fort-or-historic-city"],
    hi: {
      h1: "अकबर के धार्मिक संवाद और इबादत ख़ाना",
      metaTitle: "अकबर के धार्मिक संवाद: इबादत ख़ाना और दीन-ए-इलाही",
      metaDescription:
        "अकबर के धार्मिक संवाद: इबादत ख़ाना (प्रार्थना भवन) और दीन-ए-इलाही।",
      lead:
        "अकबर ने फ़तेहपुर सीकरी में 'इबादत ख़ाना' (प्रार्थना भवन) की स्थापना की जहाँ विभिन्न धर्मों के विद्वानों से संवाद होता था। बाद में उन्होंने 'दीन-ए-इलाही' नामक धार्मिक-समन्वय प्रयास भी किया।",
      sections: [
        {
          heading: "इबादत ख़ाना",
          body:
            "अकबर ने 1570 के दशक में इबादत ख़ाना बनाया जहाँ हिंदू, मुस्लिम, ईसाई और अन्य धर्मों के विद्वानों के साथ धार्मिक वार्ता होती थी।",
        },
        {
          heading: "धार्मिक सहिष्णुता",
          body:
            "यह अकबर की धार्मिक सहिष्णुता का प्रमाण है। फ़तेहपुर सीकरी के मस्जिद और हिंदू-शैली महलों का साथ-साथ होना इसी दृष्टिकोण को दर्शाता है।",
        },
        {
          heading: "दीन-ए-इलाही",
          body:
            "बाद में अकबर ने 'दीन-ए-इलाही' (तौहीद-ए-इलाही) नामक धार्मिक-समन्वय का प्रयास किया। इतिहासकार इसकी प्रकृति और प्रभाव पर भिन्न राय रखते हैं।",
        },
        {
          heading: "स्थान",
          body:
            "इबादत ख़ाना दीवान-ए-ख़ास के नज़दीक माना जाता है, हालाँकि सटीक स्थान पर इतिहासकारों में मतभेद है।",
        },
      ],
      faq: [
        ["इबादत ख़ाना क्या था?", "धार्मिक वार्ता का भवन।"],
        ["दीन-ए-इलाही क्या था?", "अकबर का धार्मिक-समन्वय प्रयास।"],
        ["क्या अकबर सहिष्णु थे?", "हाँ, इबादत ख़ाना इसका प्रमाण है।"],
      ],
    },
    en: {
      h1: "Akbar's Religious Dialogues and the Ibadat Khana",
      metaTitle: "Akbar's Religious Dialogues: Ibadat Khana and Din-i-Ilahi",
      metaDescription:
        "Akbar's religious dialogues: the Ibadat Khana (House of Worship) and Din-i-Ilahi.",
      lead:
        "Akbar established the Ibadat Khana (House of Worship) at Fatehpur Sikri where scholars of various religions conversed. Later he attempted a religious synthesis called Din-i-Ilahi.",
      sections: [
        {
          heading: "Ibadat Khana",
          body:
            "In the 1570s Akbar built the Ibadat Khana where scholars of Hindu, Muslim, Christian and other faiths held religious discussions.",
        },
        {
          heading: "Religious tolerance",
          body:
            "This is evidence of Akbar's religious tolerance. The mosque and Hindu-style palaces of Fatehpur Sikri together reflect this outlook.",
        },
        {
          heading: "Din-i-Ilahi",
          body:
            "Later Akbar attempted a religious synthesis called Din-i-Ilahi (Tauhid-i-Ilahi). Historians differ on its nature and impact.",
        },
        {
          heading: "Location",
          body:
            "The Ibadat Khana is considered near Diwan-i-Khas, though historians differ on its exact location.",
        },
      ],
      faq: [
        ["What was the Ibadat Khana?", "A building for religious dialogue."],
        ["What was Din-i-Ilahi?", "Akbar's religious synthesis attempt."],
        ["Was Akbar tolerant?", "Yes, the Ibadat Khana is evidence."],
      ],
    },
  },

  // ===== D. FOOD (4) =====
  {
    slug: "restaurants-near-fatehpur-sikri",
    group: "food",
    updated: "2026-10-23",
    related: ["vegetarian-food-and-sweets", "agra-road-dhabas", "cafes-near-railway-bus-stand", "where-is-fatehpur-sikri"],
    hi: {
      h1: "फ़तेहपुर सीकरी के पास रेस्टोरेंट: भोजन स्थल",
      metaTitle: "फ़तेहपुर सीकरी के पास रेस्टोरेंट: दोपहर का भोजन और विकल्प",
      metaDescription:
        "फ़तेहपुर सीकरी के पास रेस्टोरेंट: स्थान, पैदल/वाहन से पहुँच और भोजन विकल्प।",
      lead:
        "फ़तेहपुर सीकरी परिसर के बाहर और आगरा रोड पर कई भोजन स्थल हैं। यहाँ कुछ ज्ञात स्थान दिए गए हैं, लेकिन इनके खुलने का समय, मेनू और सेवा की स्थिति यात्रा से पहले स्वयं पुष्टि करें — हम किसी की सिफ़ारिश नहीं करते।",
      sections: [
        {
          heading: "परिसर के बाहर भोजन",
          body:
            "परिसर से बाहर निकलने पर छोटे रेस्टोरेंट और ढाबे मिलते हैं। सबसे नज़दीकी पार्किंग/प्रवेश से ये पैदल या वाहन से कुछ ही दूरी पर हैं।",
        },
        {
          heading: "ज्ञात स्थान (सत्यापन आवश्यक)",
          body:
            "कुछ स्थानीय स्थान: Shabbir Dhaba (Dadupura, उत्तर भारतीय भोजन), Hotel Ajay Palace (UP Roadways बस स्टैंड के पास, सरल भोजन), Night Out Cafe (रेलवे स्टेशन के पास)। ये केवल संदर्भ हैं, विवरण सत्यापन के बाद ही मानें।",
        },
        {
          heading: "भोजन के प्रकार",
          body:
            "उत्तर भारतीय थाली, शाकाहारी व्यंजन, चावल-रोटी और चाय आम मिलते हैं। कुछ स्थान गैर-शाकाहारी विकल्प भी रखते हैं।",
        },
        {
          heading: "सुझाव",
          body:
            "दोपहर के भोजन के लिए परिसर देखने के बाद नज़दीकी स्थान चुनें। वापसी मार्ग की योजना बनाएँ।",
        },
      ],
      faq: [
        ["क्या परिसर के पास रेस्टोरेंट हैं?", "हाँ, बाहर और आगरा रोड पर।"],
        ["क्या कोई विशिष्ट जगह सुझाएँ?", "हम सिफ़ारिश नहीं करते; कुछ ज्ञात नाम संदर्भ के लिए ऊपर दिए हैं।"],
        ["क्या भोजन सत्यापन ज़रूरी है?", "हाँ, खुलने का समय और सेवा यात्रा से पहले पुष्टि करें।"],
      ],
    },
    en: {
      h1: "Restaurants Near Fatehpur Sikri: Dining Spots",
      metaTitle: "Restaurants Near Fatehpur Sikri: Lunch and Options",
      metaDescription:
        "Restaurants near Fatehpur Sikri: location, walking/driving access and food options.",
      lead:
        "There are several eateries outside the complex and along Agra Road. Some known spots are listed below, but confirm their opening hours, menu and service status before travel — we recommend none specifically.",
      sections: [
        {
          heading: "Dining outside the complex",
          body:
            "Once outside the complex you find small restaurants and dhabas. They are a short walk or drive from the nearest parking/entrance.",
        },
        {
          heading: "Known spots (verify)",
          body:
            "Some local spots: Shabbir Dhaba (Dadupura, North Indian food), Hotel Ajay Palace (near UP Roadways bus stand, simple meals), Night Out Cafe (near the railway station). These are references only; treat details as needing verification.",
        },
        {
          heading: "Types of food",
          body:
            "North Indian thali, vegetarian dishes, rice-roti and tea are common. Some spots also have non-vegetarian options.",
        },
        {
          heading: "Tip",
          body:
            "For lunch, choose a nearby spot after seeing the complex. Plan your return route.",
        },
      ],
      faq: [
        ["Are there restaurants near the complex?", "Yes, outside and on Agra Road."],
        ["Do you suggest any specific place?", "We recommend none; some known names are reference only."],
        ["Is verification needed?", "Yes, confirm hours and service before travel."],
      ],
    },
  },
  {
    slug: "vegetarian-food-and-sweets",
    group: "food",
    updated: "2026-10-23",
    related: ["restaurants-near-fatehpur-sikri", "agra-road-dhabas", "cafes-near-railway-bus-stand", "fort-or-historic-city"],
    hi: {
      h1: "शाकाहारी भोजन और मिठाई: आगरा रोड पर मीठे",
      metaTitle: "फ़तेहपुर सीकरी शाकाहारी भोजन और मिठाई: स्वाद और विकल्प",
      metaDescription:
        "फ़तेहपुर सीकरी के पास शाकाहारी भोजन और मिठाई: पेठा, जलेबी और स्थानीय मिठाई।",
      lead:
        "इस क्षेत्र में शाकाहारी भोजन आम है। आगरा रोड पर मिठाई की दुकानें (जैसे सिसोदिया स्वीट्स) मिलती हैं जहाँ पेठा, जलेबी और अन्य भारतीय मिठाई मिलती हैं। विवरण सत्यापन के बाद ही मानें।",
      sections: [
        {
          heading: "शाकाहारी थाली",
          body:
            "अधिकांश स्थान शाकाहारी थाली, पूरी-सब्ज़ी, दाल-चावल और रोटी परोसते हैं। यह यात्रियों के लिए सुरक्षित और सुलभ विकल्प है।",
        },
        {
          heading: "मिठाई और पेठा",
          body:
            "आगरा का प्रसिद्ध 'पेठा' और जलेबी यहाँ के मीठे हैं। SISODIYA SWEETS जैसी दुकानें आगरा रोड पर हैं — सत्यापन आवश्यक।",
        },
        {
          heading: "चाय और नाश्ता",
          body:
            "चाय, समोसा और कचौरी जैसे हल्के नाश्ते भी मिलते हैं। ये दोपहर या शाम की हल्की भूख के लिए उपयुक्त हैं।",
        },
        {
          heading: "सुझाव",
          body:
            "शाकाहारी यात्री निश्चिंत होकर भोजन कर सकते हैं, लेकिन स्वच्छता और मूल्य की जाँच करें।",
        },
      ],
      faq: [
        ["क्या शाकाहारी भोजन मिलता है?", "हाँ, अधिकांश स्थान शाकाहारी परोसते हैं।"],
        ["क्या पेठा मिलता है?", "हाँ, आगरा रोड की मिठाई दुकानों पर।"],
        ["क्या सत्यापन ज़रूरी है?", "हाँ, मूल्य और स्वच्छता की जाँच करें।"],
      ],
    },
    en: {
      h1: "Vegetarian Food and Sweets: Sweets on Agra Road",
      metaTitle: "Fatehpur Sikri Vegetarian Food and Sweets: Flavours and Options",
      metaDescription:
        "Vegetarian food and sweets near Fatehpur Sikri: petha, jalebi and local sweets.",
      lead:
        "Vegetarian food is common in this region. On Agra Road there are sweet shops (such as SISODIYA SWEETS) selling petha, jalebi and other Indian sweets. Treat details as needing verification.",
      sections: [
        {
          heading: "Vegetarian thali",
          body:
            "Most spots serve vegetarian thali, puri-sabzi, dal-chawal and roti. It is a safe and accessible option for travellers.",
        },
        {
          heading: "Sweets and petha",
          body:
            "Agra's famous 'petha' and jalebi are the local sweets. Shops like SISODIYA SWEETS are on Agra Road — verification needed.",
        },
        {
          heading: "Tea and snacks",
          body:
            "Tea, samosa and kachori are also available as light snacks, good for a light afternoon or evening hunger.",
        },
        {
          heading: "Tip",
          body:
            "Vegetarian travellers can eat with confidence, but check hygiene and price.",
        },
      ],
      faq: [
        ["Is vegetarian food available?", "Yes, most spots serve vegetarian."],
        ["Is petha available?", "Yes, at sweet shops on Agra Road."],
        ["Is verification needed?", "Yes, check price and hygiene."],
      ],
    },
  },
  {
    slug: "agra-road-dhabas",
    group: "food",
    updated: "2026-10-23",
    related: ["restaurants-near-fatehpur-sikri", "vegetarian-food-and-sweets", "agra-to-fatehpur-sikri", "where-is-fatehpur-sikri"],
    hi: {
      h1: "आगरा रोड ढाबे: स्वयं-ड्राइव भोजन",
      metaTitle: "आगरा रोड ढाबे फ़तेहपुर सीकरी: स्वयं ड्राइव और भोजन",
      metaDescription:
        "आगरा रोड ढाबे: स्वयं गाड़ी से जाने वालों के लिए सड़क किनारे भोजन।",
      lead:
        "आगरा से फ़तेहपुर सीकरी जाते हुए आगरा रोड पर कई सड़क-किनारे ढाबे और रेस्टोरेंट हैं जो स्वयं-ड्राइव या टैक्सी यात्रियों के लिए भोजन का विकल्प देते हैं।",
      sections: [
        {
          heading: "सड़क किनारे भोजन",
          body:
            "आगरा रोड पर ढाबे सस्ते और त्वरित भोजन के लिए अच्छे हैं। ये मुख्य मार्ग के किनारे स्थित हैं।",
        },
        {
          heading: "स्वयं ड्राइव के लिए",
          body:
            "स्वयं गाड़ी से जाने वाले आगरा रोड पर रुककर भोजन कर सकते हैं। Ganpati Resort जैसे स्थान आगरा रोड पर ड्राइव भोजन के विकल्प हैं (सत्यापन आवश्यक)।",
        },
        {
          heading: "सुझाव",
          body:
            "भीड़ और समय से बचने के लिए यात्रा के बीच में भोजन की योजना बनाएँ। मूल्य पहले तय करें।",
        },
      ],
      faq: [
        ["क्या आगरा रोड पर ढाबे हैं?", "हाँ, सड़क किनारे कई ढाबे।"],
        ["क्या स्वयं ड्राइव वाले रुक सकते हैं?", "हाँ, रास्ते में भोजन कर सकते हैं।"],
        ["क्या मूल्य तय करना चाहिए?", "हाँ, भोजन से पहले मूल्य तय करें।"],
      ],
    },
    en: {
      h1: "Agra Road Dhabas: Self-drive Dining",
      metaTitle: "Agra Road Dhabas Fatehpur Sikri: Self-drive and Dining",
      metaDescription:
        "Agra Road dhabas: roadside dining for self-drive or taxi travellers.",
      lead:
        "On the way from Agra to Fatehpur Sikri, Agra Road has several roadside dhabas and restaurants offering dining options for self-drive or taxi travellers.",
      sections: [
        {
          heading: "Roadside dining",
          body:
            "Dhabas along Agra Road are good for cheap and quick meals. They sit by the main route.",
        },
        {
          heading: "For self-drive",
          body:
            "Self-drive travellers can stop on Agra Road for food. Spots like Ganpati Resort are roadside dining options (verification needed).",
        },
        {
          heading: "Tip",
          body:
            "Plan a meal in the middle of the trip to avoid crowds and time pressure. Set the price in advance.",
        },
      ],
      faq: [
        ["Are there dhabas on Agra Road?", "Yes, several roadside dhabas."],
        ["Can self-drive travellers stop?", "Yes, they can eat on the way."],
        ["Should I set the price?", "Yes, agree the price before eating."],
      ],
    },
  },
  {
    slug: "cafes-near-railway-bus-stand",
    group: "food",
    updated: "2026-10-23",
    related: ["restaurants-near-fatehpur-sikri", "vegetarian-food-and-sweets", "where-is-fatehpur-sikri", "agra-to-fatehpur-sikri"],
    hi: {
      h1: "रेलवे और बस स्टैंड के पास कैफ़े: हल्का भोजन",
      metaTitle: "रेलवे और बस स्टैंड के पास कैफ़े फ़तेहपुर सीकरी: विश्राम और हल्का भोजन",
      metaDescription:
        "फ़तेहपुर सीकरी के रेलवे/बस स्टैंड के पास कैफ़े: विश्राम, चाय और हल्का भोजन।",
      lead:
        "फ़तेहपुर सीकरी रेलवे स्टेशन और बस स्टैंड के पास कुछ कैफ़े और हल्के भोजन के स्थान हैं जहाँ यात्री विश्राम और चाय/नाश्ता ले सकते हैं।",
      sections: [
        {
          heading: "स्टेशन के पास विश्राम",
          body:
            "ट्रेन या बस से आने वाले यात्री स्टैंड के पास कैफ़े में विश्राम कर सकते हैं। Night Out Cafe जैसे स्थान स्टेशन के पास हैं (सत्यापन आवश्यक)।",
        },
        {
          heading: "हल्का भोजन और चाय",
          body:
            "कैफ़े में चाय, कॉफ़ी, सैंडविच और हल्के नाश्ते मिलते हैं। ये भारी भोजन के बजाय हल्की भूख के लिए उपयुक्त हैं।",
        },
        {
          heading: "सुझाव",
          body:
            "अपनी ट्रेन/बस के समय के अनुसार यहाँ विश्राम करें और मूल्य की जाँच करें।",
        },
      ],
      faq: [
        ["क्या स्टेशन के पास कैफ़े हैं?", "हाँ, कुछ कैफ़े और हल्के भोजन स्थान।"],
        ["क्या वहाँ चाय/कॉफ़ी मिलती है?", "हाँ, हल्के नाश्ते के साथ।"],
        ["क्या सत्यापन ज़रूरी है?", "हाँ, समय और मूल्य की जाँच करें।"],
      ],
    },
    en: {
      h1: "Cafes Near the Railway and Bus Stand: Light Meals",
      metaTitle: "Cafes Near Railway/Bus Stand Fatehpur Sikri: Rest and Light Food",
      metaDescription:
        "Cafes near Fatehpur Sikri's railway/bus stand: rest, tea and light food.",
      lead:
        "Near the Fatehpur Sikri railway station and bus stand there are some cafes and light-food spots where travellers can rest and have tea/snacks.",
      sections: [
        {
          heading: "Rest near the stand",
          body:
            "Travellers arriving by train or bus can rest at cafes near the stand. Spots like Night Out Cafe are near the station (verification needed).",
        },
        {
          heading: "Light food and tea",
          body:
            "Cafes serve tea, coffee, sandwiches and light snacks. These suit a light hunger rather than a heavy meal.",
        },
        {
          heading: "Tip",
          body:
            "Rest here according to your train/bus timing and check the price.",
        },
      ],
      faq: [
        ["Are there cafes near the stand?", "Yes, some cafes and light-food spots."],
        ["Is tea/coffee available?", "Yes, with light snacks."],
        ["Is verification needed?", "Yes, check timing and price."],
      ],
    },
  },

  // ===== E. ROUTES (8) =====
  {
    slug: "fatehpur-sikri-2-hour-walk",
    group: "routes",
    updated: "2026-10-23",
    related: ["how-long-to-visit", "buland-darwaza", "jama-masjid-fatehpur-sikri", "salim-chishti-tomb"],
    hi: {
      h1: "फ़तेहपुर सीकरी 2 घंटे की सैर: मुख्य आकर्षण",
      metaTitle: "फ़तेहपुर सीकरी 2 घंटे की सैर: तेज़ मार्ग योजना",
      metaDescription:
        "फ़तेहपुर सीकरी 2 घंटे की सैर: समय कम होने पर मुख्य स्मारक कवर करें।",
      lead:
        "यदि समय कम है तो 2 घंटे में बुलंद दरवाज़ा, जामा मस्जिद, सलीम चिश्ती दरगाह और पंच महल को कवर किया जा सकता है। यह एक तेज़ मार्ग है।",
      sections: [
        {
          heading: "मार्ग (लगभग 2 घंटे)",
          body:
            "आगरा गेट से प्रवेश → दीवान-ए-आम → अनूप तालाब → पंच महल → जामा मस्जिद/बुलंद दरवाज़ा → सलीम चिश्ती दरगाह → वापसी।",
        },
        {
          heading: "क्या छोड़ें",
          body:
            "समय बचाने के लिए छोटे भवन (बीरबल महल, तुर्की सुल्ताना, ख़्वाबगाह) को बाद के लिए छोड़ें।",
        },
        {
          heading: "सुझाव",
          body:
            "गर्मियों में सुबह जल्दी जाएँ। पानी और टोपी साथ रखें।",
        },
      ],
      faq: [
        ["क्या 2 घंटे में मुख्य स्मारक हो जाएँगे?", "हाँ, चार मुख्य स्थान।"],
        ["क्या छोटे भवन छोड़ें?", "हाँ, समय बचाने के लिए।"],
        ["सबसे अच्छा समय?", "सुबह जल्दी या शाम।"],
      ],
    },
    en: {
      h1: "Fatehpur Sikri 2-Hour Walk: Main Highlights",
      metaTitle: "Fatehpur Sikri 2-Hour Walk: Quick Route Plan",
      metaDescription:
        "Fatehpur Sikri 2-hour walk: cover the main monuments when short on time.",
      lead:
        "If short on time, in 2 hours you can cover Buland Darwaza, Jama Masjid, the tomb of Salim Chishti and Panch Mahal. This is a fast route.",
      sections: [
        {
          heading: "Route (~2 hours)",
          body:
            "Enter from Agra Gate → Diwan-i-Am → Anup Talao → Panch Mahal → Jama Masjid/Buland Darwaza → tomb of Salim Chishti → return.",
        },
        {
          heading: "What to skip",
          body:
            "To save time, leave the smaller buildings (Birbal palace, Turkish Sultana, Khwabgah) for later.",
        },
        {
          heading: "Tip",
          body:
            "In summer go early morning. Carry water and a hat.",
        },
      ],
      faq: [
        ["Will 2 hours cover the main monuments?", "Yes, the four main spots."],
        ["Skip the small buildings?", "Yes, to save time."],
        ["Best time?", "Early morning or evening."],
      ],
    },
  },
  {
    slug: "palace-complex-walking-route",
    group: "routes",
    updated: "2026-10-23",
    related: ["diwan-i-am", "diwan-i-khas", "panch-mahal", "anup-talao"],
    hi: {
      h1: "महल परिसर की पैदल सैर: गहराई से देखें",
      metaTitle: "फ़तेहपुर सीकरी महल परिसर पैदल मार्ग: विस्तृत योजना",
      metaDescription:
        "महल परिसर की पैदल सैर: दीवान-ए-आम, दीवान-ए-ख़ास, अनूप तालाब, जोधा बाई और बीरबल महल।",
      lead:
        "महल परिसर की पैदल सैर में दीवान-ए-आम, दीवान-ए-ख़ास, अनूप तालाब, ख़्वाबगाह, जोधा बाई महल और बीरबल महल शामिल हैं। यह मुग़ल शाही जीवन को समझने का सर्वोत्तम तरीका है।",
      sections: [
        {
          heading: "मार्ग",
          body:
            "आगरा गेट → दीवान-ए-आम → दीवान-ए-ख़ास → अनूप तालाब → ख़्वाबगाह → जोधा बाई महल → बीरबल महल → तुर्की सुल्ताना → पंच महल।",
        },
        {
          heading: "समय",
          body:
            "इसमें 2–3 घंटे लगते हैं। धीरे-धीरे हर भवन की वास्तुकला देखें।",
        },
        {
          heading: "सुझाव",
          body:
            "जाली और स्तंभों की नक्काशी पर ध्यान दें। पानी साथ रखें।",
        },
      ],
      faq: [
        ["महल परिसर में क्या आता है?", "दीवान, अनूप तालाब, जोधा बाई और बीरबल महल।"],
        ["इसमें कितना समय लगता है?", "2–3 घंटे।"],
        ["क्या यह टिकट क्षेत्र है?", "हाँ, मुख्य स्मारक टिकट के अंतर्गत।"],
      ],
    },
    en: {
      h1: "Palace Complex Walking Route: In Depth",
      metaTitle: "Fatehpur Sikri Palace Complex Walking Route: Detailed Plan",
      metaDescription:
        "Palace complex walking route: Diwan-i-Am, Diwan-i-Khas, Anup Talao, Jodha Bai and Birbal palaces.",
      lead:
        "The palace complex walking route includes Diwan-i-Am, Diwan-i-Khas, Anup Talao, Khwabgah, Jodha Bai's palace and Birbal's palace. It is the best way to understand Mughal royal life.",
      sections: [
        {
          heading: "Route",
          body:
            "Agra Gate → Diwan-i-Am → Diwan-i-Khas → Anup Talao → Khwabgah → Jodha Bai palace → Birbal palace → Turkish Sultana → Panch Mahal.",
        },
        {
          heading: "Time",
          body:
            "This takes 2–3 hours. Observe each building's architecture slowly.",
        },
        {
          heading: "Tip",
          body:
            "Pay attention to jali and column carving. Carry water.",
        },
      ],
      faq: [
        ["What is in the palace complex?", "Diwans, Anup Talao, Jodha Bai and Birbal palaces."],
        ["How long does it take?", "2–3 hours."],
        ["Is it ticketed?", "Yes, within the main monument ticket."],
      ],
    },
  },
  {
    slug: "mosque-dargah-walking-route",
    group: "routes",
    updated: "2026-10-23",
    related: ["jama-masjid-fatehpur-sikri", "buland-darwaza", "salim-chishti-tomb", "sufi-heritage-and-visitor-etiquette"],
    hi: {
      h1: "मस्जिद-दरगाह पैदल सैर: धार्मिक परिसर",
      metaTitle: "फ़तेहपुर सीकरी मस्जिद-दरगाह पैदल मार्ग: धार्मिक संस्कृति",
      metaDescription:
        "मस्जिद-दरगाह पैदल सैर: जामा मस्जिद, बुलंद दरवाज़ा और सलीम चिश्ती दरगाह।",
      lead:
        "मस्जिद-दरगाह पैदल सैर में जामा मस्जिद, बुलंद दरवाज़ा और सलीम चिश्ती की दरगाह शामिल हैं। यह धार्मिक और सूफ़ी संस्कृति को समझने का मार्ग है।",
      sections: [
        {
          heading: "मार्ग",
          body:
            "आगरा गेट → ऊपर चढ़ें → जामा मस्जिद प्रांगण → बुलंद दरवाज़ा → सलीम चिश्ती दरगाह → वापसी।",
        },
        {
          heading: "शिष्टाचार",
          body:
            "यह धार्मिक क्षेत्र है; जूते उतारें, शालीन वस्त्र पहनें और शांति बनाए रखें।",
        },
        {
          heading: "समय",
          body:
            "इसमें 1.5–2 घंटे लगते हैं।",
        },
      ],
      faq: [
        ["इस मार्ग में क्या आता है?", "जामा मस्जिद, बुलंद दरवाज़ा, दरगाह।"],
        ["क्या शिष्टाचार ज़रूरी है?", "हाँ, धार्मिक क्षेत्र है।"],
        ["इसमें कितना समय लगता है?", "1.5–2 घंटे।"],
      ],
    },
    en: {
      h1: "Mosque-Dargah Walking Route: Religious Precinct",
      metaTitle: "Fatehpur Sikri Mosque-Dargah Walking Route: Religious Culture",
      metaDescription:
        "Mosque-dargah walking route: Jama Masjid, Buland Darwaza and tomb of Salim Chishti.",
      lead:
        "The mosque-dargah walking route includes the Jama Masjid, Buland Darwaza and the tomb of Salim Chishti. It is a route to understand the religious and Sufi culture.",
      sections: [
        {
          heading: "Route",
          body:
            "Agra Gate → climb up → Jama Masjid courtyard → Buland Darwaza → tomb of Salim Chishti → return.",
        },
        {
          heading: "Etiquette",
          body:
            "This is a religious precinct; remove shoes, dress modestly and keep quiet.",
        },
        {
          heading: "Time",
          body:
            "This takes 1.5–2 hours.",
        },
      ],
      faq: [
        ["What is on this route?", "Jama Masjid, Buland Darwaza, dargah."],
        ["Is etiquette required?", "Yes, it is a religious precinct."],
        ["How long does it take?", "1.5–2 hours."],
      ],
    },
  },
  {
    slug: "fatehpur-sikri-half-day-itinerary",
    group: "routes",
    updated: "2026-10-23",
    related: ["how-long-to-visit", "fatehpur-sikri-2-hour-walk", "palace-complex-walking-route", "restaurants-near-fatehpur-sikri"],
    hi: {
      h1: "फ़तेहपुर सीकरी आधे दिन की योजना",
      metaTitle: "फ़तेहपुर सीकरी आधे दिन का इटिनररी: सैर और भोजन",
      metaDescription:
        "फ़तेहपुर सीकरी आधे दिन की योजना: सुबह से दोपहर तक स्मारक और भोजन।",
      lead:
        "आधे दिन (4–5 घंटे) की योजना में महल परिसर, मस्जिद-दरगाह और भोजन शामिल है। यह सबसे संतुलित दौरा है।",
      sections: [
        {
          heading: "प्रातःकाल (2 घंटे)",
          body:
            "खुलने के समय पहुँचें → महल परिसर (दीवान, अनूप तालाब, जोधा बाई महल)।",
        },
        {
          heading: "मध्याह्न (1.5 घंटे)",
          body:
            "जामा मस्जिद, बुलंद दरवाज़ा और सलीम चिश्ती दरगाह।",
        },
        {
          heading: "भोजन और विश्राम",
          body:
            "दोपहर का भोजन बाहर/आगरा रोड पर। फिर पंच महल और छोटे भवन।",
        },
        {
          heading: "सुझाव",
          body:
            "गर्मियों में दोपहर की गर्मी से बचने के लिए भोजन को बीच में रखें।",
        },
      ],
      faq: [
        ["आधा दिन में क्या आता है?", "महल, मस्जिद-दरगाह और भोजन।"],
        ["क्या भोजन शामिल है?", "हाँ, बीच में भोजन की योजना।"],
        ["कितना समय लगता है?", "4–5 घंटे।"],
      ],
    },
    en: {
      h1: "Fatehpur Sikri Half-Day Itinerary",
      metaTitle: "Fatehpur Sikri Half-Day Itinerary: Sightseeing and Lunch",
      metaDescription:
        "Fatehpur Sikri half-day itinerary: monuments and lunch from morning to noon.",
      lead:
        "A half-day (4–5 hours) plan includes the palace area, mosque-dargah and lunch. It is the most balanced visit.",
      sections: [
        {
          heading: "Morning (2 hours)",
          body:
            "Arrive at opening → palace area (Diwans, Anup Talao, Jodha Bai palace).",
        },
        {
          heading: "Midday (1.5 hours)",
          body:
            "Jama Masjid, Buland Darwaza and the tomb of Salim Chishti.",
        },
        {
          heading: "Lunch and rest",
          body:
            "Lunch outside or on Agra Road. Then Panch Mahal and smaller buildings.",
        },
        {
          heading: "Tip",
          body:
            "In summer, place lunch in the middle to avoid midday heat.",
        },
      ],
      faq: [
        ["What is in a half-day?", "Palace, mosque-dargah and lunch."],
        ["Is lunch included?", "Yes, plan lunch in the middle."],
        ["How long?", "4–5 hours."],
      ],
    },
  },
  {
    slug: "agra-fatehpur-sikri-day-trip",
    group: "routes",
    updated: "2026-10-23",
    related: ["agra-to-fatehpur-sikri", "fatehpur-sikri-half-day-itinerary", "best-time-to-visit", "where-is-fatehpur-sikri"],
    hi: {
      h1: "आगरा–फ़तेहपुर सीकरी दिन यात्रा",
      metaTitle: "आगरा–फ़तेहपुर सीकरी दिन यात्रा: एक दिन में दोनों",
      metaDescription:
        "आगरा–फ़तेहपुर सीकरी दिन यात्रा: टैक्सी/बस से एक दिन में दोनों स्थान।",
      lead:
        "एक दिन में आगरा (ताजमहल, आगरा क़िला) और फ़तेहपुर सीकरी दोनों को जोड़ना संभव है, लेकिन समय सीमित रहेगा। सुबह जल्दी शुरू करें।",
      sections: [
        {
          heading: "समय सारणी",
          body:
            "सुबह ताजमहल → आगरा क़िला → दोपहर भोजन → दोपहर में फ़तेहपुर सीकरी (2.5–3 घंटे) → शाम को आगरा वापसी।",
        },
        {
          heading: "परिवहन",
          body:
            "टैक्सी या कैब सबसे आरामदायक है। सार्वजनिक बस सस्ती लेकिन समय लेने वाली।",
        },
        {
          heading: "सुझाव",
          body:
            "फ़तेहपुर सीकरी के लिए कम से कम 2.5 घंटे रखें। गर्मियों में दोपहर की गर्मी से बचें।",
        },
      ],
      faq: [
        ["क्या एक दिन में दोनों संभव हैं?", "हाँ, लेकिन समय सीमित।"],
        ["कितना समय फ़तेहपुर सीकरी को दें?", "कम से कम 2.5 घंटे।"],
        ["कौन सा परिवहन बेहतर है?", "टैक्सी/कैब आरामदायक।"],
      ],
    },
    en: {
      h1: "Agra–Fatehpur Sikri Day Trip",
      metaTitle: "Agra–Fatehpur Sikri Day Trip: Both in One Day",
      metaDescription:
        "Agra–Fatehpur Sikri day trip: both places in one day by taxi/bus.",
      lead:
        "It is possible to combine Agra (Taj Mahal, Agra Fort) and Fatehpur Sikri in one day, but time will be tight. Start early morning.",
      sections: [
        {
          heading: "Schedule",
          body:
            "Morning Taj Mahal → Agra Fort → lunch → afternoon Fatehpur Sikri (2.5–3 hours) → return to Agra in evening.",
        },
        {
          heading: "Transport",
          body:
            "A taxi or cab is most comfortable. Public bus is cheaper but time-consuming.",
        },
        {
          heading: "Tip",
          body:
            "Allow at least 2.5 hours for Fatehpur Sikri. Avoid midday heat in summer.",
        },
      ],
      faq: [
        ["Can both be done in one day?", "Yes, but time is tight."],
        ["How much time for Fatehpur Sikri?", "At least 2.5 hours."],
        ["Which transport is better?", "Taxi/cab is comfortable."],
      ],
    },
  },
  {
    slug: "fatehpur-sikri-agra-fort-taj-mahal",
    group: "routes",
    updated: "2026-10-23",
    related: ["agra-fatehpur-sikri-day-trip", "history-of-fatehpur-sikri", "best-time-to-visit", "where-is-fatehpur-sikri"],
    hi: {
      h1: "फ़तेहपुर सीकरी, आगरा क़िला और ताजमहल: तीनों का समय निर्णय",
      metaTitle: "फ़तेहपुर सीकरी, आगरा क़िला, ताजमहल: 3 ऐतिहासिक धरोहर",
      metaDescription:
        "तीनों ऐतिहासिक धरोहर: फ़तेहपुर सीकरी, आगरा क़िला और ताजमहल के समय निर्णय।",
      lead:
        "तीनों स्मारक मुग़ल इतिहास से जुड़े हैं। एक दिन में तीनों को देखना संभव है, लेकिन गहराई से देखने के लिए दो दिन बेहतर हैं।",
      sections: [
        {
          heading: "एक दिन में",
          body:
            "सुबह ताजमहल → आगरा क़िला → दोपहर फ़तेहपुर सीकरी (2 घंटे)। यह तेज़ होगा।",
        },
        {
          heading: "दो दिन में",
          body:
            "पहले दिन आगरा के स्मारक, दूसरे दिन फ़तेहपुर सीकरी। यह अधिक आरामदायक है।",
        },
        {
          heading: "अंतर",
          body:
            "ताजमहल और आगरा क़िला आगरा शहर में हैं; फ़तेहपुर सीकरी 37–40 किमी दूर है।",
        },
      ],
      faq: [
        ["क्या तीनों एक दिन में संभव हैं?", "हाँ, लेकिन तेज़।"],
        ["क्या दो दिन बेहतर हैं?", "हाँ, गहराई से देखने के लिए।"],
        ["तीनों में क्या अंतर है?", "दो आगरा में, एक 40 किमी दूर।"],
      ],
    },
    en: {
      h1: "Fatehpur Sikri, Agra Fort and Taj Mahal: Time Trade-off",
      metaTitle: "Fatehpur Sikri, Agra Fort, Taj Mahal: Three Heritage Sites",
      metaDescription:
        "Three heritage sites: Fatehpur Sikri, Agra Fort and Taj Mahal — time trade-off.",
      lead:
        "All three monuments are linked to Mughal history. Seeing all three in one day is possible, but two days is better for depth.",
      sections: [
        {
          heading: "In one day",
          body:
            "Morning Taj Mahal → Agra Fort → afternoon Fatehpur Sikri (2 hours). This will be rushed.",
        },
        {
          heading: "In two days",
          body:
            "Day 1 the Agra monuments, Day 2 Fatehpur Sikri. This is more comfortable.",
        },
        {
          heading: "Difference",
          body:
            "The Taj Mahal and Agra Fort are in Agra city; Fatehpur Sikri is 37–40 km away.",
        },
      ],
      faq: [
        ["Can all three be done in one day?", "Yes, but rushed."],
        ["Are two days better?", "Yes, for depth."],
        ["What is the difference?", "Two in Agra, one 40 km away."],
      ],
    },
  },
  {
    slug: "fatehpur-sikri-bharatpur-keoladeo",
    group: "routes",
    updated: "2026-10-23",
    related: ["agra-fatehpur-sikri-day-trip", "where-is-fatehpur-sikri", "best-time-to-visit", "history-of-fatehpur-sikri"],
    hi: {
      h1: "फ़तेहपुर सीकरी–भरतपुर–केवलादेव: पक्षी और प्रकृति यात्रा",
      metaTitle: "फ़तेहपुर सीकरी–भरतपुर–केवलादेव: यूनेस्को धरोहर संयोजन",
      metaDescription:
        "फ़तेहपुर सीकरी के साथ भरतपुर और केवलादेव राष्ट्रीय उद्यान: यूनेस्को विरासत और पक्षी देखना।",
      lead:
        "भरतपुर फ़तेहपुर सीकरी के नज़दीक है और केवलादेव (Keoladeo) राष्ट्रीय उद्यान भी एक यूनेस्को विश्व धरोहर है। ये आगरा से 'क्रॉस-सिटी' (विस्तारित) यात्रा हैं, जिन्हें वाहन से जाना चाहिए।",
      sections: [
        {
          heading: "भरतपुर और लोहागढ़ क़िला",
          body:
            "भरतपुर राजस्थान में फ़तेहपुर सीकरी के नज़दीक है। वहाँ लोहागढ़ क़िला (Lohagarh Fort) जैसे ऐतिहासिक स्थल हैं (राजस्थान पर्यटन सामग्री देखें)।",
        },
        {
          heading: "केवलादेव राष्ट्रीय उद्यान",
          body:
            "केवलादेव (पूर्व 'भरतपुर पक्षी अभयारण्य') एक यूनेस्को विश्व धरोहर है जहाँ सर्दियों में हज़ारों प्रवासी पक्षी आते हैं।",
        },
        {
          heading: "संयोजन योजना",
          body:
            "फ़तेहपुर सीकरी को सुबह देखें और दोपहर भरतपुर/केवलादेव जाएँ। यह वाहन से किए जाने वाला विस्तारित दौरा है।",
        },
        {
          heading: "नोट",
          body:
            "इन्हें 'क़िला पैदल दायरे' में न रखें — ये आगरा से बाहर के क्रॉस-सिटी विस्तार हैं।",
        },
      ],
      faq: [
        ["क्या भरतपुर नज़दीक है?", "हाँ, राजस्थान में फ़तेहपुर सीकरी के पास।"],
        ["केवलादेव क्या है?", "एक यूनेस्को विश्व धरोहर पक्षी उद्यान।"],
        ["क्या यह विस्तारित दौरा है?", "हाँ, वाहन से जाना चाहिए।"],
      ],
    },
    en: {
      h1: "Fatehpur Sikri–Bharatpur–Keoladeo: Bird and Nature Trip",
      metaTitle: "Fatehpur Sikri–Bharatpur–Keoladeo: UNESCO Combination",
      metaDescription:
        "Fatehpur Sikri with Bharatpur and Keoladeo National Park: UNESCO heritage and birdwatching.",
      lead:
        "Bharatpur is near Fatehpur Sikri and Keoladeo (Keoladeo) National Park is also a UNESCO World Heritage Site. These are 'cross-city' (extended) trips from Agra and should be reached by vehicle.",
      sections: [
        {
          heading: "Bharatpur and Lohagarh Fort",
          body:
            "Bharatpur, in Rajasthan near Fatehpur Sikri, has historic sites such as Lohagarh Fort (see Rajasthan tourism material).",
        },
        {
          heading: "Keoladeo National Park",
          body:
            "Keoladeo (formerly 'Bharatpur Bird Sanctuary') is a UNESCO World Heritage Site where thousands of migratory birds arrive in winter.",
        },
        {
          heading: "Combination plan",
          body:
            "See Fatehpur Sikri in the morning and go to Bharatpur/Keoladeo in the afternoon. This is an extended trip by vehicle.",
        },
        {
          heading: "Note",
          body:
            "Do not place these within the 'fort walking range' — they are cross-city extensions outside Agra.",
        },
      ],
      faq: [
        ["Is Bharatpur nearby?", "Yes, in Rajasthan near Fatehpur Sikri."],
        ["What is Keoladeo?", "A UNESCO World Heritage bird park."],
        ["Is this an extended trip?", "Yes, reach by vehicle."],
      ],
    },
  },
  {
    slug: "agra-jaipur-fatehpur-sikri-stopover",
    group: "routes",
    updated: "2026-10-23",
    related: ["agra-fatehpur-sikri-day-trip", "where-is-fatehpur-sikri", "best-time-to-visit", "fort-or-historic-city"],
    hi: {
      h1: "आगरा–जयपुर रास्ते में फ़तेहपुर सीकरी: विराम",
      metaTitle: "आगरा–जयपुर फ़तेहपुर सीकरी स्टॉपओवर: रास्ते में रुकें",
      metaDescription:
        "आगरा से जयपुर जाते हुए फ़तेहपुर सीकरी में रुकें: रास्ते का विराम और समय।",
      lead:
        "आगरा से जयपुर (या इसके विपरीत) जाते हुए फ़तेहपुर सीकरी रास्ते में पड़ता है, इसलिए इसे एक विराम (stopover) के रूप में देखा जा सकता है। यहाँ 2–3 घंटे रुकना उचित है।",
      sections: [
        {
          heading: "मार्ग पर स्थिति",
          body:
            "आगरा–जयपुर मार्ग (या आगरा–जयपुर राजमार्ग) के पास होने के कारण फ़तेहपुर सीकरी रास्ते में विराम के लिए आदर्श है।",
        },
        {
          heading: "समय",
          body:
            "यहाँ कम से कम 2–3 घंटे रुकें ताकि मुख्य स्मारक देखे जा सकें।",
        },
        {
          heading: "सुझाव",
          body:
            "विराम को यात्रा के बीच में रखें और भोजन की योजना बनाएँ।",
        },
      ],
      faq: [
        ["क्या रास्ते में रुक सकते हैं?", "हाँ, आगरा–जयपुर मार्ग पर पड़ता है।"],
        ["कितना समय रुकें?", "कम से कम 2–3 घंटे।"],
        ["क्या भोजन की योजना बनाएँ?", "हाँ, बीच में विराम के लिए।"],
      ],
    },
    en: {
      h1: "Agra–Jaipur Stopover at Fatehpur Sikri",
      metaTitle: "Agra–Jaipur Fatehpur Sikri Stopover: Break on the Way",
      metaDescription:
        "Stop at Fatehpur Sikri while going from Agra to Jaipur: a break on the route and timing.",
      lead:
        "Travelling from Agra to Jaipur (or vice versa), Fatehpur Sikri lies on the way, so it can be treated as a stopover. Stopping here for 2–3 hours is appropriate.",
      sections: [
        {
          heading: "On the route",
          body:
            "Being near the Agra–Jaipur route (or Agra–Jaipur highway), Fatehpur Sikri is ideal as a break on the way.",
        },
        {
          heading: "Time",
          body:
            "Stop here for at least 2–3 hours so the main monuments can be seen.",
        },
        {
          heading: "Tip",
          body:
            "Place the stop in the middle of the trip and plan a meal.",
        },
      ],
      faq: [
        ["Can we stop on the way?", "Yes, it is on the Agra–Jaipur route."],
        ["How long to stop?", "At least 2–3 hours."],
        ["Plan a meal?", "Yes, for the mid-trip break."],
      ],
    },
  },
];

// ===== Helper exports (also consumed by prerender.mjs via entry-server) =====
export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}
export function topicSlugs(): string[] {
  return TOPICS.map((t) => t.slug);
}
export function groupLabel(group: Group, lang: Lang): string {
  return TOPIC_GROUPS[group][lang];
}
export function topicsByGroup(lang: Lang): { group: Group; label: string; items: { slug: string; title: string }[] }[] {
  return GROUP_ORDER.map((g) => ({
    group: g,
    label: TOPIC_GROUPS[g][lang],
    items: TOPICS.filter((t) => t.group === g).map((t) => ({
      slug: t.slug,
      title: t[lang].h1,
    })),
  }));
}
export interface TopicMeta {
  slug: string;
  group: Group;
  updated: string;
  related: string[];
  hi: { title: string; description: string; h1: string };
  en: { title: string; description: string; h1: string };
}
export function topicMetaList(): TopicMeta[] {
  return TOPICS.map((t) => ({
    slug: t.slug,
    group: t.group,
    updated: t.updated,
    related: t.related,
    hi: { title: t.hi.metaTitle, description: t.hi.metaDescription, h1: t.hi.h1 },
    en: { title: t.en.metaTitle, description: t.en.metaDescription, h1: t.en.h1 },
  }));
}