fetch('sections/achievements/achievements.json')
  .then(res => res.json())
  .then(data => {
    const lang = window.currentLang || 'fr_fr';
    const container = document.getElementById('achievements-content');
    container.innerHTML = `
      <h2 class="nes-text is-success" style="text-align: center; margin-bottom: 40px;">${lang === 'fr_fr' ? '🏆 DISTINCTIONS & ENGAGEMENTS' : '🏆 ACHIEVEMENTS & ENGAGEMENTS'}</h2>
      <div class="achievements-list">
        ${data.map(a => `
          <div class="achievement-card nes-container is-rounded">
            <h4 class="nes-text">${a.title[lang]}</h4>
            <p style="font-size: 8px;">${a.desc[lang]}</p>
          </div>
        `).join('')}
      </div>
    `;
  });
