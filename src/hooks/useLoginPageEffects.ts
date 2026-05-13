import { useEffect } from "react";

function qs(id: string) {
  return document.getElementById(id);
}

/**
 * Mirrors legacy login.html inline behaviors (tabs, toggles, preloader removal).
 */
export function useLoginPageEffects() {
  useEffect(() => {
    function removePreloader() {
      const p = qs("preloader");
      if (p?.parentNode) p.parentNode.removeChild(p);
    }
    function scheduleRemovePreloader() {
      if (document.readyState === "complete") setTimeout(removePreloader, 0);
      else window.addEventListener("load", removePreloader);
    }
    scheduleRemovePreloader();

    function orUiMode() {
      return document.documentElement.classList.contains("portal-lang-or");
    }

    function syncPwdToggleUi() {
      const inputPw = qs("password");
      const toggleBtn = qs("togglePassword");
      const icon = toggleBtn?.querySelector("i") ?? null;
      if (!(inputPw instanceof HTMLInputElement) || !(toggleBtn instanceof HTMLElement)) return;
      const reveal = inputPw.type === "text";
      toggleBtn.setAttribute("aria-pressed", reveal ? "true" : "false");
      const show = orUiMode()
        ? (toggleBtn.dataset.showOr ?? "Show password")
        : (toggleBtn.dataset.showEn ?? "Show password");
      const hide = orUiMode()
        ? (toggleBtn.dataset.hideOr ?? "Hide password")
        : (toggleBtn.dataset.hideEn ?? "Hide password");
      toggleBtn.setAttribute("aria-label", reveal ? hide : show);
      if (icon) {
        icon.classList.toggle("bi-eye-fill", !reveal);
        icon.classList.toggle("bi-eye-slash-fill", reveal);
      }
    }

    function syncRegPwdToggleUi() {
      const inputRegPw = qs("regPassword");
      const toggleRegBtn = qs("toggleRegPassword");
      const icon = toggleRegBtn?.querySelector("i") ?? null;
      if (!(inputRegPw instanceof HTMLInputElement) || !(toggleRegBtn instanceof HTMLElement)) return;
      const reveal = inputRegPw.type === "text";
      toggleRegBtn.setAttribute("aria-pressed", reveal ? "true" : "false");
      const show = orUiMode()
        ? (toggleRegBtn.dataset.showOr ?? "Show password")
        : (toggleRegBtn.dataset.showEn ?? "Show password");
      const hide = orUiMode()
        ? (toggleRegBtn.dataset.hideOr ?? "Hide password")
        : (toggleRegBtn.dataset.hideEn ?? "Hide password");
      toggleRegBtn.setAttribute("aria-label", reveal ? hide : show);
      if (icon) {
        icon.classList.toggle("bi-eye-fill", !reveal);
        icon.classList.toggle("bi-eye-slash-fill", reveal);
      }
    }

    const onLangChange = () => {
      syncPwdToggleUi();
      syncRegPwdToggleUi();
    };
    document.addEventListener("portalUiLangChanged", onLangChange);

    function showLeaveLoader() {
      if (qs("preloader")) return;
      const d = document.createElement("div");
      d.id = "preloader";
      d.setAttribute("aria-busy", "true");
      document.body.insertBefore(d, document.body.firstChild);
    }

    const back = qs("loginBackHome");
    if (back) back.addEventListener("click", showLeaveLoader);

    const inputPw = qs("password");
    const toggleBtn = qs("togglePassword");
    let onTogglePwd: ((e: Event) => void) | undefined;
    let onTogglePwdKey: ((e: KeyboardEvent) => void) | undefined;

    if (toggleBtn instanceof HTMLElement && inputPw instanceof HTMLInputElement) {
      onTogglePwd = () => {
        inputPw.type = inputPw.type === "password" ? "text" : "password";
        syncPwdToggleUi();
      };
      onTogglePwdKey = (e: KeyboardEvent) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          toggleBtn.click();
        }
      };
      toggleBtn.addEventListener("click", onTogglePwd);
      toggleBtn.addEventListener("keydown", onTogglePwdKey);
    }

    const inputRegPw = qs("regPassword");
    const toggleRegBtn = qs("toggleRegPassword");
    let onToggleReg: ((e: Event) => void) | undefined;
    let onToggleRegKey: ((e: KeyboardEvent) => void) | undefined;

    if (toggleRegBtn instanceof HTMLElement && inputRegPw instanceof HTMLInputElement) {
      onToggleReg = () => {
        inputRegPw.type = inputRegPw.type === "password" ? "text" : "password";
        syncRegPwdToggleUi();
      };
      onToggleRegKey = (e: KeyboardEvent) => {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          toggleRegBtn.click();
        }
      };
      toggleRegBtn.addEventListener("click", onToggleReg);
      toggleRegBtn.addEventListener("keydown", onToggleRegKey);
    }

    const shell = qs("loginCardShell");
    const tabSignin = qs("loginTabSignin");
    const tabReg = qs("loginTabRegister");
    const panelSignin = qs("loginPanelSignin");
    const panelReg = qs("loginPanelRegister");
    const btnRegClose = qs("loginRegClose");

    function setAuthPanel(mode: "signin" | "register") {
      const isReg = mode === "register";
      shell?.classList.toggle("login-card-shell--register", isReg);
      if (panelSignin instanceof HTMLElement) panelSignin.hidden = isReg;
      if (panelReg instanceof HTMLElement) panelReg.hidden = !isReg;
      if (tabSignin instanceof HTMLElement) {
        tabSignin.classList.toggle("login-auth-tab--active", !isReg);
        tabSignin.setAttribute("aria-selected", isReg ? "false" : "true");
      }
      if (tabReg instanceof HTMLElement) {
        tabReg.classList.toggle("login-auth-tab--active", isReg);
        tabReg.setAttribute("aria-selected", isReg ? "true" : "false");
      }
      if (isReg) syncRegPwdToggleUi();
      else syncPwdToggleUi();
      const visible =
        panelReg instanceof HTMLElement && isReg ? panelReg : panelSignin instanceof HTMLElement ? panelSignin : null;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (visible && !visible.hidden) void visible.offsetHeight;
        });
      });
    }

    const clickSignin = () => setAuthPanel("signin");
    const clickReg = () => setAuthPanel("register");
    tabSignin?.addEventListener("click", clickSignin);
    tabReg?.addEventListener("click", clickReg);
    btnRegClose?.addEventListener("click", clickSignin);

    syncPwdToggleUi();
    syncRegPwdToggleUi();

    return () => {
      document.removeEventListener("portalUiLangChanged", onLangChange);
      window.removeEventListener("load", removePreloader);
      back?.removeEventListener("click", showLeaveLoader);
      if (toggleBtn && onTogglePwd) toggleBtn.removeEventListener("click", onTogglePwd);
      if (toggleBtn && onTogglePwdKey) toggleBtn.removeEventListener("keydown", onTogglePwdKey);
      if (toggleRegBtn && onToggleReg) toggleRegBtn.removeEventListener("click", onToggleReg);
      if (toggleRegBtn && onToggleRegKey) toggleRegBtn.removeEventListener("keydown", onToggleRegKey);
      tabSignin?.removeEventListener("click", clickSignin);
      tabReg?.removeEventListener("click", clickReg);
      btnRegClose?.removeEventListener("click", clickSignin);
    };
  }, []);
}
