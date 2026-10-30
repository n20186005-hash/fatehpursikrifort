import type { Lang } from "@/lib/topics";

const content: Record<Lang, {
  kicker: string;
  title: string;
  answer: string;
  points: [string, string][];
}> = {
  hi: {
    kicker: "सीधा उत्तर",
    title: "फ़तेहपुर सीकरी कहाँ है?",
    answer:
      "फ़तेहपुर सीकरी उत्तर प्रदेश के आगरा ज़िले में है, आगरा से लगभग 37–40 किमी पश्चिम। यह राजस्थान में नहीं है। यह सिर्फ़ एक क़िला नहीं, बल्कि सम्राट अकबर द्वारा 1571 के आसपास बसाई गई एक नियोजित मुग़ल नगरी थी, जो 1585 तक मुग़ल राजधानी बनी रही। 1986 में इसे यूनेस्को विश्व धरोहर सूची में शामिल किया गया।",
    points: [
      ["राज्य", "उत्तर प्रदेश (राजस्थान नहीं)"],
      ["ज़िला", "आगरा"],
      ["आगरा से दूरी", "लगभग 37–40 किमी"],
      ["दर्जा", "यूनेस्को विश्व धरोहर (1986)"],
    ],
  },
  en: {
    kicker: "Quick answer",
    title: "Where is Fatehpur Sikri?",
    answer:
      "Fatehpur Sikri is in Agra district, Uttar Pradesh, about 37–40 km west of Agra. It is not in Rajasthan. More than a fort, it was a planned Mughal city founded by Emperor Akbar around 1571 and served as the Mughal capital until 1585. It was inscribed as a UNESCO World Heritage Site in 1986.",
    points: [
      ["State", "Uttar Pradesh (not Rajasthan)"],
      ["District", "Agra"],
      ["From Agra", "about 37–40 km"],
      ["Status", "UNESCO World Heritage Site (1986)"],
    ],
  },
};

export function DirectAnswer({ language }: { language: Lang }) {
  const c = content[language];
  return (
    <section className="direct-answer section-padding">
      <div className="section-heading">
        <p className="eyebrow">{c.kicker}</p>
        <h2>{c.title}</h2>
      </div>
      <p className="direct-answer-lead">{c.answer}</p>
      <div className="direct-answer-grid">
        {c.points.map(([label, value]) => (
          <div key={label} className="direct-answer-item">
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
