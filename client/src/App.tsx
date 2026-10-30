import { useEffect } from "react";
import Home from "./pages/Home";
import LegalPage from "./pages/LegalPage";
import TopicPage from "./pages/TopicPage";
import NotFound from "./pages/NotFound";
import { initializeAnalytics } from "./lib/analytics";
import { getTopic } from "./lib/topics";
export default function App({ path = "/" }: { path?: string }) {
  const language = path.startsWith("/en/") || path === "/en" ? "en" : "hi";
  const route = language === "en" ? path.slice(3) || "/" : path;
  useEffect(() => initializeAnalytics(), []);
  if (route === "/") return <Home language={language} />;
  if (route === "/privacy" || route === "/terms" || route === "/cookies")
    return (
      <LegalPage
        language={language}
        kind={route.slice(1) as "privacy" | "terms" | "cookies"}
      />
    );
  const slug = route.slice(1);
  const topic = slug ? getTopic(slug) : undefined;
  if (topic) return <TopicPage topic={topic} language={language} />;
  return <NotFound language={language} />;
}
