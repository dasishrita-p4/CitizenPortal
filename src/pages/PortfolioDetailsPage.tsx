import { useEffect } from "react";
import raw from "../content/portfolio-details-inner.html?raw";
import { HtmlSection } from "../components/HtmlSection";

export default function PortfolioDetailsPage() {
  useEffect(() => {
    document.title = "Portfolio Details - Dewi Bootstrap Template";
  }, []);

  return <HtmlSection markup={raw} />;
}
