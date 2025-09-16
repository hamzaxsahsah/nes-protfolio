fetch('sections/about/about.json')
  .then(res => res.json())
  .then(data => {
    const lang = window.currentLang || 'fr_fr';
    const container = document.getElementById('about-content');
    container.innerHTML = `
      <p class="title">${lang === 'fr_fr' ? '👤 À PROPOS DE MOI' : '👤 ABOUT ME'}</p>
      ${data.about.map((a, i) => `
        <div class="nes-balloon ${i % 2 === 0 ? 'from-left' : 'from-right'}" style="margin: 20px 0;">
          <p style="font-size: 10px; color:black;">${a[lang]}</p>
        </div>
      `).join('')}
      <div style="text-align: center; margin-top: 40px;">
        <button class="nes-btn is-success" onclick="window.open('https://kaosman.itch.io')">
          ${data.discoverGamesBtn[lang]}
        </button>
      </div>
    `;
  });
