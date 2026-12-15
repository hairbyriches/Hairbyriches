
const m=document.querySelector('.menu'),n=document.querySelector('.links');if(m&&n)m.addEventListener('click',()=>n.classList.toggle('open'));document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
const lightbox=document.querySelector('.lightbox');
if(lightbox){const large=lightbox.querySelector('img');const close=lightbox.querySelector('button');document.querySelectorAll('.work-card img').forEach(img=>{img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Open full-size image: '+img.alt);const open=()=>{large.src=img.src;large.alt=img.alt;lightbox.classList.add('open');document.body.style.overflow='hidden';close.focus();};img.addEventListener('click',open);img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});});const shut=()=>{lightbox.classList.remove('open');large.src='';document.body.style.overflow='';};close.addEventListener('click',shut);lightbox.addEventListener('click',e=>{if(e.target===lightbox)shut();});document.addEventListener('keydown',e=>{if(e.key==='Escape')shut();});}


/* HAIRBYRICHES — THEME AND CONTACT CONTROLS */
(function () {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  // Add theme and social controls
  const tools = document.createElement('div');
  tools.className = 'hr-tools';

  tools.innerHTML = `
    <a href="https://www.instagram.com/hairbyriches"
       aria-label="Instagram" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5"
          fill="none" stroke="currentColor" stroke-width="2"/>
        <circle cx="12" cy="12" r="4"
          fill="none" stroke="currentColor" stroke-width="2"/>
        <circle cx="18" cy="6" r="1.2" fill="currentColor"/>
      </svg>
    </a>
    <a href="https://www.tiktok.com/@hairbyriches"
       aria-label="TikTok" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 3v11a4 4 0 1 1-4-4"
          fill="none" stroke="currentColor" stroke-width="2.5"/>
        <path d="M14 3c1 3 3 4 6 4"
          fill="none" stroke="currentColor" stroke-width="2.5"/>
      </svg>
    </a>
    <button class="hr-theme" type="button"
      aria-label="Switch colour theme">☾</button>
  `;

  const menu = nav.querySelector('.menu');
  if (menu) menu.insertAdjacentElement('afterend', tools);
  else nav.appendChild(tools);

  // Restore saved theme
  const themeButton = tools.querySelector('.hr-theme');
  const savedTheme = localStorage.getItem('hr-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark-theme');

  function updateThemeButton() {
    const dark = document.body.classList.contains('dark-theme');
    themeButton.textContent = dark ? '☀' : '☾';
    themeButton.setAttribute('aria-label',
      dark ? 'Switch to white theme' : 'Switch to black theme');
  }

  updateThemeButton();

  themeButton.addEventListener('click', function () {
    document.body.classList.toggle('dark-theme');
    localStorage.setItem('hr-theme',
      document.body.classList.contains('dark-theme') ? 'dark' : 'light');
    updateThemeButton();
  });

  // Floating WhatsApp contact
  const whatsapp = document.createElement('a');
  whatsapp.className = 'hr-whatsapp';
  whatsapp.href = 'https://wa.me/2348182339209';
  whatsapp.target = '_blank';
  whatsapp.rel = 'noopener';
  whatsapp.setAttribute('aria-label', 'Talk to us on WhatsApp');
  whatsapp.innerHTML = '<span>Talk to us</span> <b>☏</b>';
  document.body.appendChild(whatsapp);

  // Control styling
  const style = document.createElement('style');
  style.textContent = `
    .hr-tools{display:flex;align-items:center;gap:13px}
    .hr-tools a{display:flex;width:23px;height:23px;color:var(--paper)}
    .hr-tools svg{width:100%;height:100%}
    .hr-theme{border:1px solid var(--line);background:transparent;
      color:var(--paper);border-radius:30px;padding:7px 11px;
      font-size:17px;cursor:pointer}
    .hr-whatsapp{position:fixed;right:18px;bottom:22px;z-index:90;
      display:flex;align-items:center;gap:10px;background:#167b48;
      color:white;padding:12px 17px;border-radius:40px;
      font:12px Arial,sans-serif;box-shadow:0 4px 18px #0003}
    .hr-whatsapp b{font-size:20px}
    @media(max-width:800px){
      .hr-tools{gap:9px}
      .hr-tools a{width:20px;height:20px}
      .hr-whatsapp{right:14px;bottom:16px}
    }
  `;
  document.head.appendChild(style);
})();
