// Standalone documents. Keep the app bootstrap and third-party scripts out.
const district = "https://agra.nic.in/tourist-place/";
const tourism = "https://www.tourism.rajasthan.gov.in/";
const park = tourism + "keoladeo-ghana-national-park.html";
const village = tourism + "content/rajasthan-tourism/en/tourist-destinations/chand-baori.html";

export function regionalMap(lang, origin) {
  const en = lang === "en";
  const t = (english, hindi) => en ? english : hindi;
  const home = t("/en/", "/");
  const slug = "sikri-region-map";
  const route = home + slug;
  const title = t("Fatehpur Sikri route map | Five walks and day trips", "फ़तेहपुर सीकरी का नक्शा और घूमने के पाँच रास्ते");
  const desc = t("Choose a palace walk, Sikandra, Keoladeo, the Yamuna or Abhaneri. Compare stops, travel time and ticket advice from Fatehpur Sikri.", "फ़तेहपुर सीकरी से महल, सिकंदरा, केवलादेव, यमुना या आभानेरी का रास्ता चुनें। नक्शे पर पड़ाव, सफ़र का समय और टिकट की जानकारी देखें।");
  const hub = district + "fatehpur-sikri/";
  // Each stop links to a local guide where available, otherwise to its public authority.
  const trips = [
    {
      name: t("Court and garden tombs", "दरबार से मक़बरों के बाग़ तक"),
      plan: t("5–7 hours · Sikri to Agra via Sikandra. For architecture lovers, follow red stone from a private courtyard to two very different gardens.", "5–7 घंटे · सीकरी से सिकंदरा होकर आगरा। वास्तुकला में दिलचस्पी हो तो एक निजी आँगन और दो अलग बाग़ों में लाल पत्थर का इस्तेमाल देखें।"),
      stops: [
        [home+"jodha-bai-palace", t("Jodha Bai’s Palace","जोधा बाई का महल"), t("Morning · 30–40 min. Allow 20–30 min on foot from the palace ticket entrance. Look back through the gateway to see how it screens the courtyard.", "सुबह · 30–40 मिनट। महल के टिकट वाले प्रवेश से पैदल 20–30 मिनट रखें। मुड़कर देखें कि फाटक आँगन को बाहर की नज़रों से कैसे बचाता है।")],
        [district+"tomb-of-mariam-uz-zamani/", t("Mariam’s Tomb","मरियम का मक़बरा"), t("Late morning · 25–35 min. Allow 30–45 min back to your car and 60–90 min by road. Walk along the carved façade before entering. Separate ticket.", "देर सुबह · 25–35 मिनट। गाड़ी तक लौटने के लिए 30–45 और सड़क से 60–90 मिनट रखें। अलग टिकट लें और भीतर जाने से पहले नक्काशी वाली बाहरी दीवार के साथ चलें।")],
        [district+"akbars-tomb-sikandra/", t("Akbar’s Tomb","अकबर का मक़बरा"), t("Early afternoon · 45–70 min. Drive 10–20 min between entrances, about a kilometre apart. Buy a separate ticket and compare the gateway with the receding tiers beyond.", "दोपहर की शुरुआत · 45–70 मिनट। करीब एक किमी दूर अगले प्रवेश तक गाड़ी से 10–20 मिनट रखें। अलग टिकट लें। फाटक से अंदर की ओर सिमटती मंज़िलें देखें।")]
      ],
      tip: t("Book a car with both gates named. Save 30–45 min for lunch and 30–50 min to central Agra. If delayed, go straight to Akbar’s garden.", "गाड़ी तय करते समय दोनों फाटक लिखवा लें। खाने के लिए 30–45 और आगरा शहर के केंद्र तक 30–50 मिनट रखें। देर हो तो सीधे अकबर के बाग़ जाएँ।")
    },
    {
      name: t("Birds of the wetland","आर्द्रभूमि के पक्षी"),
      plan: t("5–7 hours · Sikri to Keoladeo and back. Take binoculars for a quiet winter morning. The return ride follows the same park road.", "5–7 घंटे · सीकरी से केवलादेव जाकर वापस। सर्दियों की शांत सुबह के लिए दूरबीन रखें। पार्क में उसी रास्ते से लौटें।"),
      stops: [
        [park,t("Keoladeo main gate","केवलादेव मुख्य द्वार"),t("Early morning · 20–30 min. Drive west to Bharatpur, allowing 40–60 min. Get park entry and ask which stretches have water before hiring a cycle rickshaw.", "सुबह जल्दी · 20–30 मिनट। पश्चिम में भरतपुर तक गाड़ी से 40–60 मिनट रखें। प्रवेश टिकट लें और साइकिल रिक्शा तय करने से पहले पूछें कि कहाँ पानी है।")],
        [home+"fatehpur-sikri-bharatpur-keoladeo",t("Shanti Kutir junction","शांति कुटीर का मोड़"),t("Morning · 20–30 min. Allow 15–25 min by rickshaw. Pause on the public path near the rest house, listening for calls in the trees. No lodging needed.", "सुबह · 20–30 मिनट। रिक्शे से 15–25 मिनट रखें। विश्राम गृह के पास सार्वजनिक रास्ते पर रुककर पेड़ों में पक्षियों की आवाज़ सुनें। कमरा लेने की ज़रूरत नहीं।")],
        ["https://forest.rajasthan.gov.in/content/raj/forest/hi/forest-department/kelodev-national-park.html",t("Keoladeo temple approach","केवलादेव मंदिर का रास्ता"),t("Before noon · 40–60 min. Allow 25–45 min by rickshaw with viewing pauses. Scan the wetland from the open path within the park ticket area. Turn back at any closure.", "दोपहर से पहले · 40–60 मिनट। बीच में रुकते हुए रिक्शे से 25–45 मिनट रखें। पार्क टिकट क्षेत्र में खुले रास्ते से जलपक्षी देखें। रास्ता बंद मिले तो वहीं से लौटें।")]
      ],
      tip: t("Agree on waiting time and a round-trip price at the gate. Keep 40–60 min for the ride out, 30 for food outside and 40–60 for the drive home. Stay on marked paths and keep food away from wildlife.", "द्वार पर प्रतीक्षा सहित आने-जाने का किराया तय करें। बाहर लौटने के लिए 40–60 मिनट, बाहर खाने के लिए 30 और सीकरी की वापसी के लिए 40–60 मिनट रखें। तय पथ पर रहें और जानवरों को खाना न दें।")
    },
    {
      name: t("Yamuna garden views","यमुना किनारे के बाग़"),
      plan: t("5–7 hours · Sikri to central Agra via the left bank. Here the river replaces the coast. Head north from marble inlay to glazed tile and garden terraces.", "5–7 घंटे · सीकरी से यमुना के बाएँ किनारे होकर आगरा शहर। यहाँ समुद्र नहीं है। नदी के साथ उत्तर की ओर चलें और संगमरमर की जड़ाई, चमकदार टाइलें और बाग़ की छतें देखें।"),
      stops: [
        [district+"tomb-of-itimad-ud-daulah-baby-taj/",t("Itimad-ud-Daulah","एतमादुद्दौला"),t("Morning · 40–55 min. Allow 90–120 min by taxi from Sikri including the bridge. Buy entry at the gate. Start close to the flowers in stone, then step back to frame the river.", "सुबह · 40–55 मिनट। सीकरी से टैक्सी में पुल समेत 90–120 मिनट रखें। फाटक पर टिकट लें। पहले पत्थर के फूल पास से देखें, फिर पीछे हटकर नदी को भी तस्वीर में लें।")],
        [district+"chini-ka-rauza/",t("Chini ka Rauza","चीनी का रौज़ा"),t("Late morning · 20–30 min. Take an auto 1 km north, allowing 10–15 min. The district lists free entry. Look high on the walls for surviving blue tiles.", "देर सुबह · 20–30 मिनट। ऑटो से एक किमी उत्तर जाने में 10–15 मिनट रखें। ज़िले के अनुसार प्रवेश मुफ़्त है। दीवारों के ऊपरी हिस्से में बची नीली टाइलें खोजें।")],
        [district+"ram-bagh-bagh-i-gul-afshan/",t("Ram Bagh","राम बाग़"),t("Around noon · 35–45 min. Continue by auto for 10–20 min. Get a garden ticket and follow the terraces from the upper paths. Avoid the water’s edge.", "दोपहर के आसपास · 35–45 मिनट। ऑटो से आगे 10–20 मिनट रखें। बाग़ का टिकट लेकर ऊपर के रास्ते से अलग-अलग स्तर देखें। पानी के किनारे न उतरें।")]
      ],
      tip: t("Arrange pickup at Ram Bagh before starting. Allow 30 min for lunch and 30–60 min back across the bridge. In heavy traffic drop the last garden, especially before a train.", "चलने से पहले राम बाग़ से वापसी की गाड़ी तय करें। खाने के लिए 30 और पुल पार करके लौटने के लिए 30–60 मिनट रखें। जाम हो और ट्रेन पकड़नी हो तो आख़िरी बाग़ छोड़ दें।")
    },
    {
      name: t("A family counting walk","बच्चों के साथ गिनती की सैर"),
      plan: t("1½–2 hours · Palace entrance back to the exit. Pick this short morning walk with younger children. All three stops share the palace ticket.", "डेढ़ से दो घंटे · महल के प्रवेश से निकास तक। छोटे बच्चों के साथ सुबह की यह छोटी सैर चुनें। तीनों पड़ाव एक ही महल टिकट में हैं।"),
      stops: [
        [home+"diwan-i-am",t("Diwan-i-Am","दीवान-ए-आम"),t("First light after opening · 15 min. Allow 10–20 min for tickets and the walk in. Pick one arch and ask how many times it repeats.", "खुलने के बाद · 15 मिनट। टिकट और अंदर तक पैदल जाने के लिए 10–20 मिनट रखें। एक मेहराब चुनें और बच्चों से गिनवाएँ कि वैसी कितनी और दिखती हैं।")],
        [home+"diwan-i-khas",t("Diwan-i-Khas","दीवान-ए-ख़ास"),t("Early morning · 15–20 min. Walk 5–10 min. From the permitted viewing point trace the arms of the central pillar with a finger in the air.", "सुबह जल्दी · 15–20 मिनट। पैदल 5–10 मिनट चलें। जहाँ से देखने की अनुमति हो वहाँ से बीच के खंभे की शाखाओं का आकार हवा में उँगली से बनाएँ।")],
        [home+"panch-mahal",t("Panch Mahal","पंच महल"),t("Before the heat · 15–20 min. Walk 5–10 min across the court. Count the narrowing storeys from the ground. No climbing needed.", "धूप तेज़ होने से पहले · 15–20 मिनट। चौक से पैदल 5–10 मिनट चलें। ज़मीन से ऊपर की ओर छोटी होती मंज़िलें गिनें। चढ़ने की ज़रूरत नहीं।")]
      ],
      tip: t("Check entry before leaving. Keep 20–30 min for water and the exit. If the stone is hot, stop after the second hall. Add transfers from parking separately.", "निकलने से पहले प्रवेश की जानकारी देखें। पानी और बाहर निकलने के लिए 20–30 मिनट रखें। पत्थर तप रहा हो तो दूसरे दीवान के बाद लौटें। पार्किंग से आने-जाने का समय अलग जोड़ें।")
    },
    {
      name: t("Village stepwell and temple","गाँव की बावड़ी और मंदिर"),
      plan: t("8–11 hours · Sikri to Abhaneri and back by car. Compare a court pool with a village stepwell. Choose this only with a full day of daylight and a confirmed return.", "8–11 घंटे · सीकरी से गाड़ी में आभानेरी जाकर वापसी। शाही तालाब और गाँव की बावड़ी का अंतर देखें। दिन भर उजाला और वापसी की गाड़ी पक्की हो तभी यह रास्ता चुनें।"),
      stops: [
        [home+"anup-talao",t("Anup Talao","अनूप तालाब"),t("At opening · 15–20 min. Allow 20–30 min from the palace ticket entrance on foot. Look at the causeways leading to the middle, even if the pool is dry.", "खुलते ही · 15–20 मिनट। महल के टिकट वाले प्रवेश से पैदल 20–30 मिनट रखें। पानी न हो तब भी बीच के मंच तक जाने वाले रास्तों को देखें।")],
        [village,t("Chand Baori, Abhaneri","चाँद बावड़ी, आभानेरी"),t("Late morning · 35–45 min. Allow 30–45 min to rejoin your car and 2½–3½ hours west via Bharatpur. Check admission at the counter. View the stair patterns from behind the barrier.", "देर सुबह · 35–45 मिनट। गाड़ी तक लौटने के लिए 30–45 मिनट और भरतपुर होकर पश्चिम की ओर ढाई से साढ़े तीन घंटे रखें। काउंटर पर टिकट की जानकारी लें। घेराबंदी के पीछे से सीढ़ियों का जाल देखें।")],
        [tourism+"religious-places.html",t("Harshat Mata temple","हर्षत माता मंदिर"),t("Midday · 15–25 min. Walk 5–10 min next door. Ask about access before entering and wait outside during worship if requested. Check temple entry separately from the stepwell.", "दोपहर · 15–25 मिनट। बगल के मंदिर तक पैदल 5–10 मिनट रखें। प्रवेश के बारे में पूछें और कहा जाए तो पूजा के दौरान बाहर रुकें। मंदिर के प्रवेश की जानकारी अलग से लें।")]
      ],
      tip: t("Confirm interstate charges, waiting and return time with the driver the day before. Allow 45 min for lunch and 2½–3½ hours back. If fog delays departure, stay in Sikri.", "एक दिन पहले चालक से दूसरे राज्य के शुल्क, इंतज़ार और वापसी का समय तय करें। खाने के लिए 45 मिनट और लौटने के लिए ढाई से साढ़े तीन घंटे रखें। कोहरे से देर हो तो सीकरी में रहें।")
    }
  ];
  const faq = [
    [t("Can I do all five in one day?","क्या पाँचों रास्ते एक दिन में पूरे होंगे?"),t("Choose one. Sikandra and the Yamuna lead towards Agra while the park and village take you west.", "एक चुनें। सिकंदरा और यमुना आगरा की ओर हैं जबकि पार्क और गाँव पश्चिम में हैं।")],
    [t("Can I come by bus?","क्या बस से आ सकते हैं?"),t("Agra district lists buses from Idgah and ISBT. Check the last return before choosing the family walk. The village timings assume a private car.", "आगरा ज़िले के अनुसार ईदगाह और आईएसबीटी से बसें हैं। परिवार वाली सैर से पहले वापसी की आख़िरी बस पूछ लें। गाँव का समय निजी गाड़ी के हिसाब से है।")],
    [t("Does the palace ticket cover the park?","क्या महल के टिकट से पार्क में जा सकते हैं?"),t("No. Arrange separate park entry in Bharatpur and ask for the rickshaw price before boarding.", "नहीं। भरतपुर में पार्क का अलग टिकट लें और बैठने से पहले रिक्शे का किराया पूछें।")],
    [t("When should I go birding?","पक्षी देखने कब जाएँ?"),t("Try a winter morning once visibility improves. Ask staff about current water levels. In dense fog postpone the drive.", "सर्दियों में सुबह कोहरा छँटने पर जाएँ। पानी की स्थिति कर्मचारियों से पूछें। घना कोहरा हो तो सफ़र टालें।")]
  ];
  const colors = ["#92371e","#206244","#185682","#80427a","#834e04"];
  const sikri = t("Sikri","सीकरी");
  const dots = [
    [230,67,t("Sikandra","सिकंदरा")],[114,147,t("Bharatpur","भरतपुर")],
    [284,104,t("Agra","आगरा")],[195,133,sikri],[46,204,t("Abhaneri","आभानेरी")]
  ];
  return {route,html:`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="google-adsense-account" content="ca-pub-9279583389810634" />
    <template data-adsense-src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9279583389810634"></template>
<title>${title}</title><meta name="description" content="${desc}">
<link rel="canonical" href="${origin+route}">
${["hi","en","x-default"].map(l=>`<link rel="alternate" hreflang="${l}" href="${origin}${l==="en"?"/en":""}/${slug}">`).join("")}
<style>
*{box-sizing:border-box}body{background:#fcf6eb;color:#34251e;margin:auto;max-width:68rem;padding:0 5% 3rem;font:1.08rem/1.7 system-ui,sans-serif;overflow-wrap:anywhere}
h1,h2{font-family:Georgia,serif;line-height:1.3;color:#753420;text-wrap:balance}h1{font-size:clamp(2rem,5vw,3.7rem);margin:.45em 0}h2{margin:.5em 0}
a,summary{color:#793116;text-underline-offset:.22em;font-weight:650;cursor:pointer}
a:focus-visible,summary:focus-visible{outline:3px solid #135890;outline-offset:3px}
header,footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;border-block:1px solid #ba997a;padding:1rem 0}
figure{margin:1rem 0}svg{display:block;width:100%;max-width:30rem;margin:auto}figcaption{font-size:.94rem}
nav a{display:flex;align-items:center;gap:.8rem;min-height:3.25rem;border-bottom:1px solid #cbb49b;color:var(--ink)}
b{background:var(--ink);color:white;border-radius:50%;min-width:2rem;line-height:2rem;text-align:center}
article,section{margin:2rem 0;padding:1rem 0;border-top:3px solid var(--ink,#ab704d);scroll-margin-top:1rem}article h2,li::marker{color:var(--ink)}
article:target{background:#fffaf3}ol{padding-left:1.55rem}li::marker{font-weight:bold}
li p{margin:.3rem 0 1rem}aside{padding:1rem;background:#f2e6d4;border-left:4px solid var(--ink)}
details{padding:.8rem 0;border-bottom:1px solid #cbb49b}
@media(min-width:48rem){.key{display:grid;grid-template-columns:1.15fr 1fr;gap:2rem;align-items:center}ol{display:grid;grid-template-columns:repeat(3,1fr);gap:2.4rem}}
</style></head><body>
<header><a href="${home}">← ${t("Fatehpur Sikri Fort","फ़तेहपुर सीकरी का किला")}</a><a lang="${t("hi","en")}" href="${t("/","/en/")+slug}">${t("हिन्दी","English")}</a></header>
<main><h1>${t("Fatehpur Sikri map: five routes from the fort","फ़तेहपुर सीकरी का नक्शा और किले से पाँच रास्ते")}</h1>
<p>${t("Heading back to Agra? Choose tombs or river gardens. Go west for birds or a village stepwell. With just two hours inside the palace, follow the counting walk.","आगरा लौट रहे हैं तो मक़बरे या नदी किनारे के बाग़ चुनें। पक्षियों या गाँव की बावड़ी के लिए पश्चिम जाएँ। महल में सिर्फ़ दो घंटे हों तो बच्चों के साथ गिनती की सैर करें।")}</p>
<div class="key" id="map"><figure>
<svg viewBox="0 0 330 246" role="img" aria-labelledby="region">
<title id="region">${t("West to east: Abhaneri, Bharatpur, Sikri, then Sikandra and Agra to the northeast. Route four stays in Sikri.","पश्चिम से पूर्व आभानेरी, भरतपुर, सीकरी और फिर उत्तर-पूर्व में सिकंदरा व आगरा। चौथा रास्ता सीकरी में है।")}</title>
<rect width="330" height="246" rx="16" fill="#f1e2c9"/>
<path d="M277 0Q265 45 301 72T309 153" stroke="#98bec7" fill="none" stroke-width="6"/>
<path d="M29 52V19l-6 12m6-12 6 12" stroke="#50331d" fill="none" stroke-width="2"/>
<g font-size="16.5" text-anchor="middle" font-weight="650" fill="#352316"><text x="30" y="71">${t("N","उत्तर")}</text>
${dots.map(([x,y,label],i)=>`<path d="M195 133 ${["Q191 98 230 67","Q154 127 114 147","Q244 127 284 104","m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0","Q130 155 46 204"][i]}" fill="none" stroke="${colors[i]}" stroke-width="3" stroke-dasharray="5 3"/>`).join("")}
${dots.map(([x,y,label],i)=>`<circle cx="${x}" cy="${y}" r="11" fill="${colors[i]}"/><text x="${x}" y="${y+5}" fill="white">${i+1}</text><text x="${x}" y="${y+[ -18,-18,-18,34,29][i]}">${label}</text>`).join("")}</g></svg>
<figcaption>${t("Direction sketch, not to scale. Use the numbered links in the list below the map to see each route. The drawing itself is not clickable.","दिशा का खाका है, पैमाने पर नहीं। हर रास्ते के पड़ाव देखने के लिए नीचे की सूची में नंबर वाले लिंक पर क्लिक करें। नक्शे पर क्लिक नहीं कर सकते।")}</figcaption></figure>
<nav aria-label="${t("Routes","रास्ते")}">${trips.map((r,i)=>`<a style="--ink:${colors[i]}" href="#trip${i+1}"><b>${i+1}</b>${r.name}</a>`).join("")}</nav></div>
<p>${t("Times are planning allowances from Sikri, including breaks. Check traffic and same-day admission before setting out. Stop names open guides or official visitor information.","समय सीकरी से निकलने और बीच में आराम का अनुमान है। निकलने से पहले यातायात और उसी दिन की प्रवेश व्यवस्था जाँचें। पड़ाव के नाम पर गाइड या सरकारी जानकारी मिलेगी।")}</p>
${trips.map((r,i)=>`<article id="trip${i+1}" tabindex="-1" style="--ink:${colors[i]}"><h2>${i+1} · ${r.name}</h2><p>${r.plan}</p><ol>${r.stops.map(([url,name,body])=>`<li><a href="${url}">${name}</a><p>${body}</p></li>`).join("")}</ol><aside>${r.tip}</aside><a href="#map">↑ ${t("Map","नक्शा")}</a></article>`).join("")}
<section><h2>${t("Before leaving","निकलने से पहले")}</h2>
<p><a href="${hub}">${t("District transport and entry advice","आगरा ज़िले की परिवहन और प्रवेश जानकारी")}</a> · <a href="${home}parking-and-battery-bus">${t("Parking transfers","पार्किंग से सवारी")}</a> · <a href="${home}fatehpur-sikri-tickets">${t("Palace tickets","महल के टिकट")}</a></p>
<p>${t("Save tickets, pickup pins, passport, visa and insurance copies securely offline. Carry ID, a charged phone, a compatible adapter and small rupee notes in case cards or mobile data fail.","टिकट, मिलने की जगह, पासपोर्ट, वीज़ा और बीमा की प्रतियाँ सुरक्षित ऑफ़लाइन रखें। पहचान पत्र, चार्ज फ़ोन, सही अडैप्टर और कार्ड या नेटवर्क न चलने पर छोटे रुपये के नोट रखें।")}</p>
<p>${t("Use authorised guides, agree fees first and keep valuables close. Cover shoulders and knees at shrines, follow shoe signs and ask before photographing people. In an emergency call","अधिकृत गाइड लें, शुल्क पहले तय करें और सामान सँभालें। धर्मस्थल पर कंधे और घुटने ढकें, जूते उतारने के निर्देश मानें और लोगों की तस्वीर से पहले पूछें। आपातकाल में फ़ोन करें")} <a href="https://www.mha.gov.in/scheme/dial-112-emergency-response-support-system-erss">112</a>.</p></section>
<section><h2>${t("Route questions","रास्तों से जुड़े सवाल")}</h2>${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</section></main>
<footer>${["privacy","terms","cookies"].map((page,i)=>`<a href="${home+page}">${t(["Privacy","Terms","Cookies"][i],["गोपनीयता","शर्तें","कुकीज़"][i])}</a>`).join("")}</footer>
</body></html>`};
}
