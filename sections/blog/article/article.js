document.addEventListener('DOMContentLoaded', function() {
  const container = document.getElementById('article-content');
  const lang = window.currentLang || 'en_eh';
  let article = null;
  try {
    article = JSON.parse(localStorage.getItem('selectedArticle'));
  } catch (e) {}
  if (article) {
      let bodyHtml = '';
      if (Array.isArray(article.body)) {
        article.body.forEach(item => {
          if (item.type === 'text') {
            bodyHtml += `<p style="text-align:center; margin: 20px 0;">${item.text[lang]}</p>`;
          } else if (item.type === 'image') {
            bodyHtml += `
              <figure style="display:flex; flex-direction:column; align-items:center; margin: 30px 0;">
                <img src="${item.src}" alt="${item.caption[lang]}" style="max-width:100%; height:auto; border-radius:10px; box-shadow:0 2px 8px #0002;" />
                <figcaption style="font-size:12px; color:#92cc41; margin-top:8px; text-align:center;">${item.caption[lang]}</figcaption>
              </figure>
            `;
          }
        });
      }
      container.innerHTML = `
        <h2 class="nes-text is-success" style="text-align:center;">${article.title[lang]}</h2>
        <div class="nes-container is-rounded" style="margin: 20px auto; max-width: 600px;">
          <p>${article.content[lang]}</p>
          ${bodyHtml}
        </div>
        <button class="nes-btn is-primary" onclick="window.history.back()">${lang === 'fr_fr' ? 'Retour' : 'Back'}</button>
      `;
    } else {
      container.innerHTML = `<p style='text-align:center;'>${lang === 'fr_fr' ? 'Aucun article trouvé.' : 'No article found.'}</p>`;
    }
});
// Dummy loader for article page
