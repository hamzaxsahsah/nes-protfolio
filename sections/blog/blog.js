fetch('sections/blog/blog.json')
  .then(res => res.json())
  .then(data => {
    const lang = window.currentLang || 'en_eh';
    const container = document.getElementById('blog-content');
    container.innerHTML = `
      <h2 class="nes-text is-success" style="text-align: center; margin-bottom: 40px;">${lang === 'fr_fr' ? '📝 BLOG' : '📝 BLOG'}</h2>
      <div class="blog-list">
        ${data.posts.length === 0 ? `<p style='text-align:center;'>${lang === 'fr_fr' ? 'Aucun article pour le moment.' : 'No posts yet.'}</p>` : data.posts.map(post => `
          <div class="blog-card nes-container is-rounded" style="cursor:pointer; margin-bottom:10px;" data-id="${post.id}">
            <h4 class="nes-text">${post.title[lang]}</h4>
            <p style="font-size: 10px;">${post.content[lang].substring(0, 60)}...</p>
            <div class="blog-article-content" style="max-height:0; overflow:hidden; transition:max-height 0.7s cubic-bezier(.77,0,.18,1); background:#222; border-radius:10px; margin-top:10px;"></div>
          </div>
        `).join('')}
      </div>
    `;
    // Add click listeners for toggling
    data.posts.forEach(post => {
      const card = container.querySelector(`.blog-card[data-id='${post.id}']`);
      const contentDiv = card.querySelector('.blog-article-content');
      card.addEventListener('click', function(e) {
        // Prevent toggling if clicking inside content
        if (e.target.closest('.blog-article-content')) return;
        if (contentDiv.style.maxHeight === '0px' || !contentDiv.style.maxHeight) {
          // Build article HTML
          let bodyHtml = '';
          if (Array.isArray(post.body)) {
            post.body.forEach(item => {
              if (item.type === 'text') {
                bodyHtml += `<p style=\"text-align:center; margin: 20px 0;\">${item.text[lang]}</p>`;
              } else if (item.type === 'image') {
                bodyHtml += `
                  <figure style=\"display:flex; flex-direction:column; align-items:center; margin: 30px 0;\">
                    <img src=\"${item.src}\" alt=\"${item.caption[lang]}\" style=\"max-width:100%; height:auto; border-radius:10px; box-shadow:0 2px 8px #0002;\" />
                    <figcaption style=\"font-size:12px; color:#92cc41; margin-top:8px; text-align:center;\">${item.caption[lang]}</figcaption>
                  </figure>
                `;
              }
            });
          }
          contentDiv.innerHTML = `
            <div style=\"padding:20px;\">
              <h3 class=\"nes-text is-primary\" style=\"text-align:center;\">${post.title[lang]}</h3>
              <p style=\"text-align:center; font-size:12px; color:#aaa;\">${post.content[lang]}</p>
              ${bodyHtml}
            </div>
          `;
          contentDiv.style.maxHeight = contentDiv.scrollHeight + 'px';
        } else {
          contentDiv.style.maxHeight = '0px';
        }
      });
    });
  });
