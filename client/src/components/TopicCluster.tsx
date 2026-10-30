import { topicsByGroup, type Lang } from "@/lib/topics";

export function TopicCluster({ language }: { language: Lang }) {
  const groups = topicsByGroup(language);
  const prefix = language === "en" ? "/en" : "";
  return (
    <section className="topic-cluster section-padding">
      <div className="section-heading">
        <h2>
          {language === "hi" ? "विषय अनुसार और जानें" : "Explore by topic"}
        </h2>
        <p>
          {language === "hi"
            ? "यात्रा की योजना और विशिष्ट प्रश्नों के लिए विस्तृत गाइड।"
            : "Detailed guides for planning your visit and common questions."}
        </p>
      </div>
      <div className="topic-cluster-grid">
        {groups.map((group) => (
          <div key={group.group} className="topic-cluster-group">
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item.slug}>
                  <a href={`${prefix}/${item.slug}`}>{item.title}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
