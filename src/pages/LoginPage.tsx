import { useEffect } from "react";
import loginMarkup from "../content/login-inner.html?raw";
import { HtmlSection } from "../components/HtmlSection";
import { useLoginPageEffects } from "../hooks/useLoginPageEffects";

export default function LoginPage() {
  useLoginPageEffects();

  useEffect(() => {
    document.title = "Login · Citizen Portal | Odisha Police";
  }, []);

  return <HtmlSection markup={loginMarkup} />;
}
