import { NavLink } from "react-router-dom";

type Props = {
  /** On `/login`, use `/` + hash so in-page anchors target the homepage. On `/`, plain `#hash` works. */
  absoluteHomeHashes?: boolean;
};

/** Gov-style portal header matched to legacy index.html structure. */
export function PortalSiteHeader({ absoluteHomeHashes = false }: Props) {
  const h = (id: string) => (absoluteHomeHashes ? `/#${id}` : `#${id}`);

  return (
    <header
      id="header"
      className="portal-site-header scroll-up-sticky fixed-top z-[1035] flex flex-col items-stretch overflow-visible ring-1 ring-portalcyan-400/25 shadow-portal-lg"
    >
      <div className="gov-utility-bar">
        <div className="container-fluid container-xl gov-utility-inner d-flex flex-wrap align-items-center justify-content-between">
          <div className="gov-utility-left">
            <span className="gov-utility-title">
              Government of Odisha{" "}
              <span className="gov-header-odia" lang="or">
                {" "}
                | ଓଡ଼ିଶା ସରକାର
              </span>
            </span>
          </div>
          <div className="gov-utility-right d-flex flex-wrap align-items-center justify-content-end gap-2">
            <div className="gov-accessibility-group d-flex align-items-center gap-1" aria-label="Text size controls">
              <button type="button" className="btn-font-size" data-font-step="-1" title="Smaller text">
                A-
              </button>
              <button type="button" className="btn-font-size active" data-font-step="0" title="Default text size">
                A
              </button>
              <button type="button" className="btn-font-size" data-font-step="1" title="Larger text">
                A+
              </button>
            </div>
            <button
              type="button"
              className="gov-util-icon"
              id="portalResetPrefs"
              title="Reset display settings"
              aria-label="Reset display settings"
            >
              <i className="bi bi-arrow-counterclockwise" />
            </button>
            <button type="button" className="gov-util-icon" id="portalContrastToggle" title="Toggle contrast" aria-label="Toggle high contrast">
              <i className="bi bi-circle-half" />
            </button>
            <button
              type="button"
              className="gov-util-icon portal-sathi-util-trigger"
              id="portalSathiHeaderOpen"
              title="SATHI help"
              aria-label="Open SATHI help assistant"
            >
              <img src="/assets/img/policebot.png" alt="" className="portal-sathi-util-img" width={22} height={22} decoding="async" />
            </button>
            <a href="#" className="gov-util-icon" title="Sitemap" aria-label="Sitemap">
              <i className="bi bi-diagram-3" />
            </a>
            <NavLink className={({ isActive }) => `gov-util-link-login${isActive ? " active" : ""}`} to="/login">
              <i className="bi bi-lock-fill me-1" />
              <span>
                <span className="lang-en">Login</span>
                <span className="lang-or" lang="or">
                  ଲଗଇନ୍
                </span>
              </span>
            </NavLink>
            <div className="gov-lang-inline" role="group" aria-label="Display language">
              <button type="button" className="gov-lang-btn gov-lang-active" id="portalLangEn" aria-pressed={true} title="English">
                English
              </button>
              <span className="gov-lang-sep" aria-hidden="true">
                |
              </span>
              <button type="button" className="gov-lang-btn" id="portalLangOr" lang="or" aria-pressed={false} title="ଓଡ଼ିଆ">
                ଓଡ଼ିଆ
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="gov-brand-strip">
        <div className="container-fluid container-xl gov-brand-inner d-flex align-items-stretch justify-content-between flex-wrap gap-2 py-2">
          <NavLink
            className="gov-brand-main gov-brand-main-link d-flex align-items-center gap-2 text-decoration-none flex-grow-1 flex-lg-grow-0 min-w-0"
            to="/"
          >
            <img src="/assets/img/Odisha_Police_Logo.png" alt="" className="gov-brand-logo" data-aos="fade-in" />
            <div className="gov-brand-text text-start">
              <h1 className="gov-brand-title mb-0">Citizen Portal </h1>
              <p className="gov-brand-sub mb-0">Government of Odisha </p>
            </div>
            <span className="gov-brand-divider d-none d-sm-block flex-shrink-0" aria-hidden="true" />
            <img src="/assets/img/odisha-govt-new-seeklogo.png" className="gov-brand-emblem img-fluid flex-shrink-0" alt="" />
          </NavLink>
          <div className="gov-official-card" role="region" aria-label="Chief Minister">
            <div className="gov-official-copy text-md-end">
              <div className="gov-official-name">
                <span className="lang-en">Sri. Mohan Charan Majhi</span>
                <span className="lang-or" lang="or">
                  ଶ୍ରୀ ମୋହନ ଚରଣ ମାଝି
                </span>
              </div>
              <div className="gov-official-role">
                <span className="lang-en">Chief Minister of Odisha</span>
                <span className="lang-or" lang="or">
                  ମୁଖ୍ୟମନ୍ତ୍ରୀ, ଓଡ଼ିଶା
                </span>
              </div>
            </div>
            <img src="/assets/img/mohanmajhi.jpg" className="gov-official-photo" alt="" />
          </div>
        </div>
      </div>

      <div className="gov-nav-strip">
        <div className="container-fluid container-xl position-relative d-flex align-items-center gov-nav-inner">
          <nav id="navmenu" className="navmenu navmenu-portal flex-grow-1">
            <ul>
              <li>
                <NavLink to="/" className={({ isActive }) => (isActive ? "active" : undefined)} end>
                  <i className="bi bi-house-door-fill me-1" aria-hidden="true" />
                  <span className="align-middle">
                    <span className="lang-en">Home</span>
                    <span className="lang-or" lang="or">
                      ମୁଖ୍ୟ ପୃଷ୍ଠା
                    </span>
                  </span>
                </NavLink>
              </li>
              <li>
                <a href={h("about")}>
                  <span className="lang-en">About</span>
                  <span className="lang-or" lang="or">
                    ପରିଚୟ
                  </span>
                </a>
              </li>
              <li>
                <a href={h("services")}>
                  <span className="lang-en">Citizen Services</span>
                  <span className="lang-or" lang="or">
                    ନାଗରିକ ସେବା
                  </span>
                </a>
              </li>
              <li className="dropdown">
                <a href="#">
                  <span>
                    <span className="lang-en">Useful Links</span>
                    <span className="lang-or" lang="or">
                      ଉପଯୋଗୀ ଲିଙ୍କ୍
                    </span>
                  </span>{" "}
                  <i className="bi bi-chevron-down toggle-dropdown" />
                </a>
                <ul>
                  <li>
                    <a href="#">
                      <span className="lang-en">Government of Odisha</span>
                      <span className="lang-or" lang="or">
                        ଓଡ଼ିଶା ସରକାର
                      </span>
                    </a>
                  </li>
                  <li className="dropdown">
                    <a href="#">
                      <span>
                        <span className="lang-en">National Crime Records Bureau</span>
                        <span className="lang-or" lang="or">
                          ଜାତୀୟ ଅପରାଧ ରେକର୍ଡ ବ୍ୟୁରୋ
                        </span>
                      </span>{" "}
                      <i className="bi bi-chevron-down toggle-dropdown" />
                    </a>
                    <ul>
                      <li>
                        <a href="#">
                          <span className="lang-en">State Crime Records Bureau, Odisha</span>
                          <span className="lang-or" lang="or">
                            ରାଜ୍ୟ ଅପରାଧ ରେକର୍ଡ ବ୍ୟୁରୋ, ଓଡ଼ିଶା
                          </span>
                        </a>
                      </li>
                      <li>
                        <a href="#">
                          <span className="lang-en">Others</span>
                          <span className="lang-or" lang="or">
                            ଅନ୍ୟାନ୍ୟ
                          </span>
                        </a>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <a href="#">INTERPOL</a>
                  </li>
                  <li>
                    <a href="#">
                      <span className="lang-en">Bureau of Police Research &amp; Development</span>
                      <span className="lang-or" lang="or">
                        ପୋଲିସ୍ ଗବେଷଣା ଓ ଉନ୍ନୟନ ବ୍ୟୁରୋ
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href="#">CHRI</a>
                  </li>
                </ul>
              </li>
              <li>
                <a href={h("gallary")}>
                  <span className="lang-en">Gallery</span>
                  <span className="lang-or" lang="or">
                    ଗ୍ୟାଲେରୀ
                  </span>
                </a>
              </li>
              <li>
                <a href={h("team")}>
                  <span className="lang-en">FAQ's</span>
                  <span className="lang-or" lang="or">
                    ପ୍ରଚଳିତ ପ୍ରଶ୍ନ
                  </span>
                </a>
              </li>
              <li>
                <a href={h("contact")}>
                  <span className="lang-en">Contact</span>
                  <span className="lang-or" lang="or">
                    ଯୋଗାଯୋଗ
                  </span>
                </a>
              </li>
            </ul>
            <i className="mobile-nav-toggle d-xl-none bi bi-list" />
          </nav>
        </div>
      </div>
    </header>
  );
}
