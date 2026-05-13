import { NavLink } from "react-router-dom";

/** Classic Dewi template header used on starter / portfolio / service detail pages */
export function DewiSimpleHeader() {
  return (
    <header
      id="header"
      className="header fixed inset-x-0 top-0 z-[1030] flex w-full items-center shadow-portal-lg ring-1 ring-portalcyan-400/25 backdrop-blur-sm bg-white/95 supports-[backdrop-filter]:bg-white/88"
    >
      <div className="container-fluid container-xl position-relative d-flex align-items-center">
        <NavLink className="logo d-flex align-items-center me-auto" to="/">
          <h1 className="sitename">Dewi</h1>
        </NavLink>

        <nav id="navmenu" className="navmenu">
          <ul>
            <li>
              <a href="/#hero">Home</a>
            </li>
            <li>
              <a href="/#about">About</a>
            </li>
            <li>
              <a href="/#services">Services</a>
            </li>
            <li>
              <a href="/#portfolio">Portfolio</a>
            </li>
            <li>
              <a href="/#team">Team</a>
            </li>
            <li className="dropdown">
              <a href="#">
                <span>Dropdown</span> <i className="bi bi-chevron-down toggle-dropdown" />
              </a>
              <ul>
                <li>
                  <a href="#">Dropdown 1</a>
                </li>
                <li className="dropdown">
                  <a href="#">
                    <span>Deep Dropdown</span> <i className="bi bi-chevron-down toggle-dropdown" />
                  </a>
                  <ul>
                    <li>
                      <a href="#">Deep Dropdown 1</a>
                    </li>
                    <li>
                      <a href="#">Deep Dropdown 2</a>
                    </li>
                    <li>
                      <a href="#">Deep Dropdown 3</a>
                    </li>
                    <li>
                      <a href="#">Deep Dropdown 4</a>
                    </li>
                    <li>
                      <a href="#">Deep Dropdown 5</a>
                    </li>
                  </ul>
                </li>
                <li>
                  <a href="#">Dropdown 2</a>
                </li>
                <li>
                  <a href="#">Dropdown 3</a>
                </li>
                <li>
                  <a href="#">Dropdown 4</a>
                </li>
              </ul>
            </li>
            <li>
              <a href="/#contact">Contact</a>
            </li>
          </ul>
          <i className="mobile-nav-toggle d-xl-none bi bi-list" />
        </nav>

        <a className="cta-btn" href="/#about">
          Get Started
        </a>
      </div>
    </header>
  );
}
