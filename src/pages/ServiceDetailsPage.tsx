import { useEffect } from "react";
import raw from "../content/service-details-inner.html?raw";
import { HtmlSection } from "../components/HtmlSection";

export default function ServiceDetailsPage() {
  useEffect(() => {
    document.title = "Service Details - Dewi Bootstrap Template";
  }, []);

  return <HtmlSection markup={raw} />;
}
