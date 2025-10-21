class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background: rgba(16, 24, 39, 0.8);
          backdrop-filter: blur(8px);
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          position: sticky;
          top: 0;
          z-index: 50;
        }
        .logo {
          background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          font-weight: 700;
          font-size: 1.5rem;
          display: flex;
          align-items: center;
        }
        .logo-icon {
          margin-right: 0.5rem;
        }
        ul {
          display: flex;
          gap: 1.5rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        a {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          font-weight: 500;
          transition: all 0.2s;
          display: flex;
          align-items: center;
        }
        a:hover {
          color: #06b6d4;
        }
        .nav-icon {
          margin-right: 0.5rem;
          width: 1rem;
          height: 1rem;
        }
        .theme-toggle {
          background: transparent;
          border: none;
          cursor: pointer;
          color: rgba(255, 255, 255, 0.8);
          padding: 0;
          display: flex;
          align-items: center;
        }
        .theme-toggle:hover {
          color: #06b6d4;
        }
        @media (max-width: 768px) {
          nav {
            flex-direction: column;
            padding: 1rem;
          }
          ul {
            margin-top: 1rem;
          }
        }
</style>
      <nav>
        <div class="logo">
          <i data-feather="activity" class="logo-icon"></i>
          <span>BSSC Explorer</span>
        </div>
        <ul>
          <li><a href="https://bssc.live" target="_blank" rel="noopener">
            <i data-feather="globe" class="nav-icon"></i> BSSC Website
          </a></li>
          <li><a href="https://docs.bssc.live" target="_blank" rel="noopener">
            <i data-feather="book" class="nav-icon"></i> Documentation
          </a></li>
          <li>
            <button id="theme-toggle" class="theme-toggle">
              <i data-feather="moon" class="nav-icon"></i>
            </button>
          </li>
        </ul>
</nav>
    `;
  }
}
customElements.define('custom-navbar', CustomNavbar);