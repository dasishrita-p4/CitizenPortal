import { useEffect } from "react";
import homeMarkup from "../content/home-main-footer.html?raw";
import { HtmlSection } from "../components/HtmlSection";
import { HomeTransparentNav } from "../components/home/HomeTransparentNav";
import { HomeAnnouncementMarquee } from "../components/home/HomeAnnouncementMarquee";
import { HomeHeroIgod } from "../components/home/HomeHeroIgod";
import { HomeStatsCounters } from "../components/home/HomeStatsCounters";
import { HomeOnlineServicesGrid } from "../components/home/HomeOnlineServicesGrid";
import { HomeTipsFeedbackRow } from "../components/home/HomeTipsFeedbackRow";
import { FloatingChatbot } from "../components/home/FloatingChatbot";

export default function HomePage() {
  useEffect(() => {
    document.title = "Citizen Portal || Odisha Police";
    document.documentElement.classList.add("scroll-smooth");
    return () => {
      document.documentElement.classList.remove("scroll-smooth");
    };
  }, []);

  return (
    <main id="home" className="main portal-react-home bg-gradient-to-b from-portal-950 via-slate-100 to-white">
      <HomeTransparentNav />
      <HomeAnnouncementMarquee />
      <HomeHeroIgod />
      <HomeStatsCounters />
      <HomeOnlineServicesGrid />
      <HomeTipsFeedbackRow />
      <div className="pt-6 sm:pt-10">
        <HtmlSection markup={homeMarkup} />
      </div>
      <FloatingChatbot />
    </main>
  );
}
