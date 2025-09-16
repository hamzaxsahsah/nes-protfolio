fetch('sections/home/home.json')
  .then(res => res.json())
  .then(data => {
    const lang = window.currentLang || 'fr_fr';
    const container = document.getElementById('home-content');
    container.innerHTML = `
      <h1 class="hero-title nes-text is-primary">${data.name}</h1>
      <p class="hero-subtitle">${data.title[lang]}</p>
      <p class="nes-text" style="font-size: 10px; margin-bottom: 30px;">${data.description[lang]}</p>
      <div style="margin-bottom: 20px;">
        <button class="nes-btn" onclick="setLanguage('fr_fr')">Français</button>
        <button class="nes-btn" onclick="setLanguage('en_eh')">English</button>
      </div>
      <div style="margin-bottom: 20px;">
        <span id="greeting">${lang === 'fr_fr' ? 'Bonjour!' : 'Hello!'}</span> <span id="farewell">${lang === 'fr_fr' ? 'Au revoir!' : 'Goodbye!'}</span>
      </div>
      <div class="contact-info">
        ${data.contact.map((c, i) => `<div class="contact-item nes-container is-rounded">${c.icon ? c.icon : ''} ${typeof c.text === 'object' ? c.text[lang] : c.text}</div>`).join('')}
      </div>
      <button class="nes-btn is-primary" onclick="window.open('mailto:sahsah.hamza.dev@gmail.com')">
        ${lang === 'fr_fr' ? 'Contactez-moi !' : 'Contact me!'}
      </button>
    `;
  });
