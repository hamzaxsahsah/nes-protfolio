fetch('sections/projects/projects.json')
  .then(res => res.json())
  .then(data => {
    const lang = window.currentLang || 'fr_fr';
    const container = document.getElementById('projects-content');
    container.innerHTML = `
      <p class="title">${lang === 'fr_fr' ? '🎮 PROJETS & RÉALISATIONS' : '🎮 PROJECTS & ACHIEVEMENTS'}</p>
      <h3 class="nes-text is-warning" style="margin-bottom: 20px;">${lang === 'fr_fr' ? 'Développement de Jeux' : 'Game Development'}</h3>
      <div class="games-showcase">
        ${data.games.map(game => `
          <div class="game-card">
            <h4 class="nes-text is-primary">${game.title}</h4>
            <p style="font-size: 8px; margin: 10px 0;">${game.desc[lang]}</p>
            <button class="nes-btn is-warning" onclick="window.open('${game.link}')">
              ${lang === 'fr_fr' ? 'Jouer' : 'Play'}
            </button>
          </div>
        `).join('')}
      </div>
      <h3 class="nes-text is-warning" style="margin: 40px 0 20px;">${lang === 'fr_fr' ? 'Projets Professionnels' : 'Professional Projects'}</h3>
      ${data.professional.map(proj => `
        <div class="project-card">
          <h4 class="nes-text is-success">${proj.title[lang]}</h4>
          <p class="job-description">${proj.desc[lang]}</p>
          <div class="tech-stack">
            ${proj.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>
        </div>
      `).join('')}
    `;
  });
