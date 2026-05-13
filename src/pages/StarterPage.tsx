import { useEffect } from "react";
import raw from "../content/starter-page-inner.html?raw";
import { HtmlSection } from "../components/HtmlSection";

export default function StarterPage() {
  useEffect(() => {
    document.title = "Starter Page - Dewi Bootstrap Template";
  }, []);

  return <HtmlSection markup={raw} />;
}
