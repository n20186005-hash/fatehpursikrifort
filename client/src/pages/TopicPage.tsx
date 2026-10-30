/**
 * 设计提示：赤砂石的门槛——专题页沿用法律页的留白与细边线，但以群组分节与内链卡片扩展信息层级。
 */
import { BrandMark } from "@/components/BrandMark";
import { ChevronDown, Languages, ArrowLeft } from "lucide-react";
import { useMemo } from "react";
import {
  getTopic,
  groupLabel,
  type Lang,
  type Topic,
} from "@/lib/topics";

type Language = "hi" | "en";

const updatedLabel: Record<Language, string> = {
  hi: "अंतिम अद्यतन",
  en: "Last updated",
};
const backLabel: Record<Language, string> = {
  hi: "मुख्य गाइड पर लौटें",
  en: "Return to the guide",
};
const guideHome: Record<Language, string> = {
  hi: "मुख्य गाइड",
  en: "Guide",
};
const relatedLabel: Record<Language, string> = {
  hi: "संबंधित विषय",
  en: "Related topics",
};
const faqTitle: Record<Language, string> = {
  hi: "अक्सर पूछे जाने वाले प्रश्न",
  en: "Frequently asked questions",
};
const legalFooter: Record<Language, { privacy: string; terms: string; cookies: string }> = {
  hi: { privacy: "गोपनीयता", terms: "सेवा शर्तें", cookies: "कुकी सेटिंग" },
  en: { privacy: "Privacy", terms: "Terms of use", cookies: "Cookie settings" },
};
const footerStatement: Record<Language, string> = {
  hi: "यह स्वतंत्र सूचना गाइड है; इसका किसी सरकारी निकाय, आधिकारिक संस्था या संचालक से संबंध नहीं है।",
  en: "This independent information guide is not affiliated with a government body, official institution or operator.",
};

function relatedLink(slug: string, prefix: string): string {
  return prefix + "/" + slug;
}

export default function TopicPage({
  topic,
  language,
}: {
  topic: Topic;
  language: Language;
}) {
  const t = topic[language];
  const prefix = language === "en" ? "/en" : "";
  const canonical = (language === "en" ? "/en" : "") + "/" + topic.slug;
  const otherLang: Lang = language === "hi" ? "en" : "hi";
  const otherHref = (otherLang === "en" ? "/en" : "") + "/" + topic.slug;
  const groupName = groupLabel(topic.group, language);
  const footerLegal = legalFooter[language];

  const structuredData = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `https://fatehpursikrifort.com${canonical}#webpage`,
          url: `https://fatehpursikrifort.com${canonical}`,
          name: t.h1,
          inLanguage: language,
          isPartOf: { "@id": "https://fatehpursikrifort.com/#website" },
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: guideHome[language],
                item: `https://fatehpursikrifort.com${prefix}/`,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: groupName,
                item: `https://fatehpursikrifort.com${prefix}/`,
              },
              {
                "@type": "ListItem",
                position: 3,
                name: t.h1,
                item: `https://fatehpursikrifort.com${canonical}`,
              },
            ],
          },
        },
        {
          "@type": "FAQPage",
          mainEntity: t.faq.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        },
      ],
    }),
    [t, language, canonical, groupName, prefix]
  );

  const relatedItems = topic.related
    .map((slug) => {
      const rel = getTopic(slug);
      if (!rel) return null;
      return { slug, title: rel[language].h1 };
    })
    .filter((x): x is { slug: string; title: string } => x !== null);

  return (
    <div className="topic-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <header className="topic-header">
        <a href={prefix + "/"} className="topic-brand">
          <BrandMark className="topic-mark" />
          <span>{language === "hi" ? "फ़तेहपुर सीकरी" : "Fatehpur Sikri"}</span>
        </a>
        <a
          className="language-button topic-language"
          href={otherHref}
          hrefLang={otherLang}
          aria-label={language === "hi" ? "Switch to English" : "हिंदी में बदलें"}
        >
          <Languages size={15} />
          {language === "hi" ? "EN" : "हिं"}
        </a>
      </header>

      <main className="topic-main">
        <nav className="breadcrumb" aria-label={relatedLabel[language]}>
          <a href={prefix + "/"}>{guideHome[language]}</a>
          <span aria-hidden="true">/</span>
          <span>{groupName}</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{t.h1}</span>
        </nav>

        <section className="topic-hero">
          <a href={prefix + "/"} className="back-link">
            <ArrowLeft size={16} />
            {backLabel[language]}
          </a>
          <p className="topic-group">{groupName}</p>
          <h1>{t.h1}</h1>
          <p className="topic-updated">
            {updatedLabel[language]}: {topic.updated}
          </p>
          <p className="topic-lead">{t.lead}</p>
        </section>

        <section className="topic-content">
          {t.sections.map((section) => (
            <article key={section.heading} className="topic-section">
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </article>
          ))}
        </section>

        {relatedItems.length > 0 && (
          <section className="related-section">
            <h2>{relatedLabel[language]}</h2>
            <div className="related-grid">
              {relatedItems.map((item) => (
                <a
                  key={item.slug}
                  className="related-card"
                  href={relatedLink(item.slug, prefix)}
                >
                  <span>{groupName}</span>
                  <strong>{item.title}</strong>
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="topic-faq">
          <h2>{faqTitle[language]}</h2>
          <div className="faq-list">
            {t.faq.map(([question, answer], index) => (
              <details key={question} open={index === 0}>
                <summary>
                  {question}
                  <ChevronDown size={20} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="topic-footer">
        <p>{footerStatement[language]}</p>
        <div>
          <a href={prefix + "/privacy"}>{footerLegal.privacy}</a>
          <a href={prefix + "/terms"}>{footerLegal.terms}</a>
          <a href={prefix + "/cookies"}>{footerLegal.cookies}</a>
        </div>
      </footer>
    </div>
  );
}
