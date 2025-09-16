let data = {};
fetch('langData.json')
  .then(res => res.json())
  .then(json => {
    data = json;
    setLanguage(window.currentLang || 'en_eh');
  });

function setLanguage(lang) {
  if (!data[lang]) return;
  document.getElementById('greeting').textContent = data[lang].greeting;
  document.getElementById('farewell').textContent = data[lang].farewell;
  // Menu
  const menuIds = ['home','experience','projects','education','skills','achievements','about'];
  menuIds.forEach(id => {
    const el = document.getElementById('menu-' + id);
    if (el) el.textContent = data[lang].menu[id];
  });
  // Hero section
  document.getElementById('hero-title').textContent = data[lang].heroTitle;
  document.getElementById('hero-subtitle').textContent = data[lang].heroSubtitle;
  document.getElementById('hero-text').textContent = data[lang].heroText;
  document.getElementById('contact-btn').textContent = data[lang].contactBtn;
  // Contact info
  for (let i = 0; i < 3; i++) {
    const el = document.getElementById('contact-' + i);
    if (el) el.textContent = data[lang].contact[i];
  }
  // Section titles
  document.getElementById('experience-title').textContent = data[lang].experienceTitle;
  document.getElementById('projects-title').textContent = data[lang].projectsTitle;
  document.getElementById('games-title').textContent = data[lang].gamesTitle;
  document.querySelectorAll('.play-btn').forEach(btn => btn.textContent = data[lang].playBtn);
  document.getElementById('professional-projects-title').textContent = data[lang].professionalProjectsTitle;
  document.getElementById('education-title').textContent = data[lang].educationTitle;
  document.getElementById('skills-title').textContent = data[lang].skillsTitle;
  document.getElementById('achievements-title').textContent = data[lang].achievementsTitle;
  document.getElementById('about-title').textContent = data[lang].aboutTitle;
  // About text
  for (let i = 0; i < 3; i++) {
    const el = document.getElementById('about-text-' + i);
    if (el) el.textContent = data[lang].aboutText[i];
  }
  document.getElementById('discover-games-btn').textContent = data[lang].discoverGamesBtn;
}

window.setLanguage = setLanguage;
