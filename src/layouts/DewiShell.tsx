import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useLayoutEffect } from "react";
import { DewiSimpleHeader } from "../components/DewiSimpleHeader";
import { removePortalPreloader } from "../lib/removePortalPreloader";

const BODY_BY_PATH: Record<string, string> = {
  "/service-details": "service-details-page",
  "/portfolio-details": "portfolio-details-page",
  "/starter-page": "starter-page-page",
};

export function DewiShell() {
  const loc = useLocation();

  useLayoutEffect(() => {
    window.dispatchEvent(new CustomEvent("portal-route-changed"));
  }, [loc.pathname, loc.hash]);

  useEffect(() => {
    document.body.className = BODY_BY_PATH[loc.pathname] ?? "";
    return () => {
      document.body.className = "";
    };
  }, [loc.pathname]);

  useEffect(() => {
    removePortalPreloader();
  }, []);

  return (
    <div className="dewi-depth-root relative isolate min-h-screen">
      <div id="preloader" />
      <DewiSimpleHeader />
      <Outlet />
      <a href="#" id="scroll-top" className="scroll-top d-flex align-items-center justify-content-center shadow-portal">
        <i className="bi bi-arrow-up-short" />
      </a>
    </div>
  );
}
