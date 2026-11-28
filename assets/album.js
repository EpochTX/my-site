document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('#photo-grid');
  const dialog = document.querySelector('#photo-dialog');
  const largeImage = document.querySelector('#dialog-image');
  const captionEl = document.querySelector('#dialog-caption');
  const closeBtn = dialog?.querySelector('button');
  const isSafePhotoSrc = src => typeof src === 'string' && src.trim() !== '' && !/^\s*(?:javascript|vbscript|data):/i.test(src);
  const updateCloseLabel = () => closeBtn?.setAttribute('aria-label', Site.text('关闭照片', 'Close photo'));
  updateCloseLabel();
  document.addEventListener('site:language', updateCloseLabel);
  const photos = Array.isArray(window.LIFE_PHOTOS) ? window.LIFE_PHOTOS.filter(p => p && isSafePhotoSrc(p.src)) : [];
  if (!grid || !dialog || !largeImage || !photos.length) return;
  const empty = document.querySelector('#album-empty');
  if (empty) empty.hidden = true;
  let current; const captions = [];
  const label = p => Site.lang === 'en' ? (p.captionEn || p.caption || p.altEn || p.alt || 'A little moment') : (p.caption || p.alt || '生活瞬间');
  function refreshLabels() {
    captions.forEach((entry) => {
      const {p,button,img,title} = entry;
      title.textContent = label(p);
      img.alt = Site.lang === 'en' ? (p.altEn || p.alt || label(p)) : (p.alt || label(p));
      button.setAttribute('aria-label', Site.text('查看照片：','View photo: ') + label(p));
      if (entry.errEl) entry.errEl.textContent = Site.text('照片暂时无法显示','Photo unavailable');
    });
    if (current && captionEl) captionEl.textContent = label(current);
  }
  photos.forEach(p => {
    const card = document.createElement('article'); card.className = 'photo-card';
    const button = document.createElement('button'); button.type = 'button'; button.className = 'photo-button';
    const img = document.createElement('img'); img.src = p.src; img.loading = 'lazy'; img.decoding = 'async';
    if (typeof p.position === 'string' && /^[a-z0-9%.\s-]+$/i.test(p.position)) img.style.objectPosition = p.position;
    const caption=document.createElement('div');caption.className='photo-caption';
    const title=document.createElement('span'), date=document.createElement('span');date.textContent=p.date||'';
    const entry = {p,button,img,title,errEl:null};
    img.addEventListener('error', () => { button.disabled = true; const message=document.createElement('p');message.textContent=Site.text('照片暂时无法显示','Photo unavailable');entry.errEl=message;button.replaceChildren(message); });
    button.append(img);
    button.addEventListener('click', () => {current=p;largeImage.src=p.src;largeImage.alt=img.alt;if(captionEl)captionEl.textContent=label(p);dialog.showModal();});
    caption.append(title,date);card.append(button,caption);grid.append(card);captions.push(entry);
  });
  refreshLabels();document.addEventListener('site:language',refreshLabels);
  closeBtn?.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
});
