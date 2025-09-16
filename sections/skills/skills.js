fetch('sections/skills/skills.json')
  .then(res => res.json())
  .then(data => {
    const lang = window.currentLang || 'fr_fr';
    const container = document.getElementById('skills-content');
    container.innerHTML = `
      <p class="title">${lang === 'fr_fr' ? '⚡ COMPÉTENCES TECHNIQUES' : '⚡ TECHNICAL SKILLS'}</p>
      <div class="skills-grid">
        <div class="skill-category">
          <h4 class="nes-text is-warning">${lang === 'fr_fr' ? 'Langages' : 'Languages'}</h4>
          <div class="tech-stack">
            ${data.languages.map(l => `<span class="tech-tag">${l}</span>`).join('')}
          </div>
        </div>
        <div class="skill-category">
          <h4 class="nes-text is-warning">Frameworks</h4>
          <div class="tech-stack">
            ${data.frameworks.map(f => `<span class="tech-tag">${f}</span>`).join('')}
          </div>
        </div>
        <div class="skill-category">
          <h4 class="nes-text is-warning">${lang === 'fr_fr' ? 'Bases de Données' : 'Databases'}</h4>
          <div class="tech-stack">
            ${data.databases.map(d => `<span class="tech-tag">${d}</span>`).join('')}
          </div>
        </div>
        <div class="skill-category">
          <h4 class="nes-text is-warning">Game Dev</h4>
          <div class="tech-stack">
            ${data.gameDev.map(g => `<span class="tech-tag">${g}</span>`).join('')}
          </div>
        </div>
      </div>
    `;
  });
