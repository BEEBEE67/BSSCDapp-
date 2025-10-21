class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: rgba(16, 24, 39, 0.8);
          backdrop-filter: blur(8px);
          color: rgba(255, 255, 255, 0.6);
          padding: 2rem;
          text-align: center;
          margin-top: 3rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .footer-links {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 1rem;
        }
        .footer-links a {
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          transition: color 0.2s;
          display: flex;
          align-items: center;
        }
        .footer-links a:hover {
          color: #06b6d4;
        }
        .footer-icon {
          margin-right: 0.5rem;
          width: 1rem;
          height: 1rem;
        }
        .copyright {
          font-size: 0.875rem;
        }
        @media (max-width: 768px) {
          .footer-links {
            flex-direction: column;
            gap: 0.5rem;
          }
        }
      </style>
      <footer>
        <div class="footer-content">
          <div class="footer-links">
            <a href="https://github.com/bsscnetwork" target="_blank" rel="noopener">
              <i data-feather="github" class="footer-icon"></i> GitHub
            </a>
            <a href="https://twitter.com/bssclive" target="_blank" rel="noopener">
              <i data-feather="twitter" class="footer-icon"></i> Twitter
            </a>
            <a href="https://t.me/bsscnetwork" target="_blank" rel="noopener">
              <i data-feather="send" class="footer-icon"></i> Telegram
            </a>
          </div>
          <p class="copyright">© ${new Date().getFullYear()} BSSC Network Explorer. Built for BSSC Hackathon.</p>
        </div>
      </footer>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);