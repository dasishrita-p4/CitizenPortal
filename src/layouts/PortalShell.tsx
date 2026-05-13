import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useLayoutEffect } from "react";
import { PortalSiteHeader } from "../components/PortalSiteHeader";
import { PortalChatAndScroll } from "../components/PortalChrome";
import { removePortalPreloader } from "../lib/removePortalPreloader";

export function PortalShell() {
  const loc = useLocation();
  const isLogin = loc.pathname === "/login";
  const isHome = loc.pathname === "/" || loc.pathname === "";

  useLayoutEffect(() => {
    window.dispatchEvent(new CustomEvent("portal-route-changed"));
  }, [loc.pathname, loc.hash]);

  useEffect(() => {
    document.documentElement.classList.add("portal-index");
    return () => {
      document.documentElement.classList.remove("portal-index");
    };
  }, []);

  useEffect(() => {
    const base = isLogin ? "login-page-body index-page" : "index-page";
    document.body.className = isHome ? `${base} portal-home-layout` : base;
    return () => {
      document.body.className = "";
    };
  }, [isLogin, isHome]);

  useEffect(() => {
    removePortalPreloader();
  }, []);

  return (
    <div className="portal-depth-scene relative isolate min-h-screen">
      <div id="preloader" />
      {!isHome && <PortalSiteHeader absoluteHomeHashes={isLogin} />}
      <Outlet />
      <PortalChatAndScroll />
    </div>
  );
}
