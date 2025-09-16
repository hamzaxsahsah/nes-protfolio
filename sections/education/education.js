fetch('sections/education/education.json')
  .then(res => res.json())
  .then(data => {
    const lang = window.currentLang || 'fr_fr';
    const container = document.getElementById('education-content');
    container.innerHTML = `
      <h2 class="nes-text is-success" style="text-align: center; margin-bottom: 40px;">${lang === 'fr_fr' ? '🎓 FORMATION' : '🎓 EDUCATION'}</h2>
      <div class="education-timeline">
        ${data.map(ed => `
          <div class="education-item">
            <h3 class="nes-text is-primary">${ed.school}</h3>
            <p class="job-period">${ed.period[lang]}</p>
            <p class="job-title">${ed.degree[lang]}</p>
            <p class="job-description">${ed.desc[lang]}</p>
          </div>
        `).join('')}
      </div>
    `;
  });
