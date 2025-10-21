class CustomParticles extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
          pointer-events: none;
        }
        .particle {
          position: absolute;
          background: rgba(6, 182, 212, 0.5);
          border-radius: 50%;
          animation: float linear infinite;
        }
        @keyframes float {
          0% { transform: translateY(0) translateX(0); }
          100% { transform: translateY(-100vh) translateX(100px); }
        }
      </style>
    `;

    // Create particles
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      
      // Random properties
      const size = Math.random() * 6 + 2;
      const posX = Math.random() * window.innerWidth;
      const posY = Math.random() * window.innerHeight * 2;
      const duration = Math.random() * 20 + 10;
      const delay = Math.random() * -20;
      const opacity = Math.random() * 0.5 + 0.1;
      
      // Apply styles
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${posX}px`;
      particle.style.top = `${posY}px`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.opacity = opacity;
      
      this.shadowRoot.appendChild(particle);
    }
  }
}

customElements.define('custom-particles', CustomParticles);