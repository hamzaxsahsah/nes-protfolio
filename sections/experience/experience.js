fetch('sections/experience/experience.json')
  .then(res => res.json())
  .then(data => {
    const lang = window.currentLang || 'fr_fr';
    const container = document.getElementById('experience-content');
    container.innerHTML = `
      <h2 class="nes-text is-success" style="text-align: center; margin-bottom: 40px;">${lang === 'fr_fr' ? '💼 EXPÉRIENCE PROFESSIONNELLE' : '💼 PROFESSIONAL EXPERIENCE'}</h2>
      ${data.map(exp => `
        <div class="experience-card">
          <h3 class="company-name">${exp.company}</h3>
          <p class="job-title">${exp.title[lang]}</p>
          <p class="job-period">${exp.period[lang]}</p>
          <ul class="job-description nes-list is-disc">
            ${exp.tasks[lang].map(t => `<li>${t}</li>`).join('')}
          </ul>
          <div class="tech-stack">
            ${exp.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>
        </div>
      `).join('')}
    `;
  });
