/* Boccini — shared nav and footer for every page, plus reveal-on-scroll. Load after products.js. */
(function(){
  const page=document.body.dataset.page||'', P=BOCCINI.products;
  // contact details (Astera Skin Ventures), used by the footer, the Enquire page and the WhatsApp button
  const C=BOCCINI.CONTACT={ email:'Asteraskinventures@gmail.com', phone:'+65 8877 8133', tel:'+6588778133', wa:'6588778133',
    address:'2 Jurong East Street 21, #04-13A, IMM Building, Singapore 609601',
    waText:'Hi, I would like to enquire about Boccini.' };
  C.waUrl=`https://wa.me/${C.wa}?text=${encodeURIComponent(C.waText)}`;
  const on=k=>page===k?' on':'';
  document.body.insertAdjacentHTML('afterbegin',`
<header class="topnav${page==='home'?' dark':''}" id="topnav">
  <a class="brand" href="/">BOCCIN<i>I</i></a>
  <nav class="pills"><a class="${on('products').trim()}" href="products">Products</a><a class="${on('about').trim()}" href="about">About us</a><a class="${on('blog').trim()}" href="blog">Blog</a><a class="hot" href="contact">Enquire</a></nav>
</header>`);
  const link=p=>`<li><a href="product?id=${p.id}">${BOCCINI.fullName(p)}</a></li>`;
  const slot=document.getElementById('footer');
  if(slot) slot.outerHTML=`
<footer class="foot">
  <div class="foot-cols">
    <div class="foot-brand"><a class="brand" href="/">BOCCIN<i>I</i></a><p>A bottle of choice. Precision skincare, designed for the right moment.</p>
      <address class="foot-contact"><a href="tel:${C.tel}">${C.phone}</a><a href="mailto:${C.email}">${C.email}</a><span>${C.address}</span></address>
      <a class="btn" href="contact">Enquire <span>→</span></a></div>
    <div><h4>Dewy Peel</h4><ul>${P.filter(p=>p.shelf).map(link).join('')}</ul></div>
    <div><h4>More products</h4><ul>${P.filter(p=>!p.shelf).map(link).join('')}<li><a href="products#range">All products</a></li></ul></div>
    <div><h4>Boccini</h4><ul><li><a href="/">Home</a></li><li><a href="products">Products</a></li><li><a href="about">About us</a></li><li><a href="blog">Blog</a></li><li><a href="contact">Enquire</a></li></ul></div>
  </div>
  <div class="foot-base"><span>© 2026 Boccini. All rights reserved.</span><span>A bottle of choice</span></div>
</footer>`;
  // WhatsApp, always at the bottom right
  document.body.insertAdjacentHTML('beforeend',`<a class="wa" href="${C.waUrl}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3.2A12.7 12.7 0 0 0 5.1 22.4L3.3 28.8l6.6-1.7A12.7 12.7 0 1 0 16 3.2Zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-3.9 1 1-3.8-.3-.4A10.5 10.5 0 1 1 16 26.4Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.4 1.4.6 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.7-.4Z"/></svg></a>`);
  // inner pages: the nav gains a soft white backing once the page scrolls (the home and products pages manage their own)
  const nav=document.getElementById('topnav');
  if(!document.body.dataset.navManual){ const f=()=>nav.classList.toggle('solid',scrollY>30); addEventListener('scroll',f,{passive:true}); f(); }
  // Opening a product: the bottle that was clicked grows and travels into the product page's hero pose, then the page swaps.
  // The pose must mirror --peek-h / --peek-top in site.css.
  const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches, FLY_MS=950, FLY_EASE='cubic-bezier(.7,0,.2,1)';
  // Page transitions: the page fades in on arrival, and fades out before going to another page of the site.
  // (Product links keep their own bottle flight.)
  requestAnimationFrame(()=>requestAnimationFrame(()=>document.documentElement.classList.remove('pt-in')));
  addEventListener('pageshow',e=>{ if(e.persisted) document.documentElement.classList.remove('pt-out','pt-in'); });
  document.addEventListener('click',e=>{
    const a=e.target.closest&&e.target.closest('a[href]'); if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    if(a.target&&a.target!=='_self') return; const href=a.getAttribute('href'); if(!href||href.startsWith('#')||/^(mailto|tel|https?:)/i.test(href)) return;
    if(/product(\.html)?\?id=/.test(href)) return;                       // handled by the bottle flight
    const url=new URL(href,location.href); if(url.origin!==location.origin) return;
    if(url.pathname===location.pathname&&url.search===location.search){ return; }
    e.preventDefault(); if(REDUCED){ location.href=url.href; return; }
    try{ sessionStorage.setItem('bpt','1'); }catch(_){}
    document.documentElement.classList.add('pt-out'); setTimeout(()=>{ location.href=url.href; },380);
  });
  let flying=null;
  BOCCINI.fly=function(p,src){
    if(flying) return true;
    const r=src.getBoundingClientRect(); if(REDUCED||r.height<8) return false;
    const vw=document.documentElement.clientWidth, vh=innerHeight, mob=innerWidth<=760;
    const H=(mob?0.95:1.35)*vh, W=H*1400/2200, top=(mob?0.46:0.40)*vh-H*100/2200, left=vw/2-W/2;
    const veil=document.createElement('div'); veil.className='flyveil';
    const fadeEl=document.createElement('div'); fadeEl.className='flyfade';
    const img=new Image(); img.className='flybottle'; img.alt=''; img.src=BOCCINI.image(p);
    img.style.cssText=`left:${left}px;top:${top}px;width:${W}px;height:${H}px;transform:translate(${r.left-left}px,${r.top-top}px) scale(${r.height/H})`;
    flying={veil,fadeEl,img,src};
    const start=()=>{ if(!flying) return;
      document.body.append(veil,img,fadeEl); src.style.visibility='hidden'; document.documentElement.classList.add('flying');
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        veil.style.opacity=1; fadeEl.style.opacity=1;
        img.style.transition=`transform ${FLY_MS}ms ${FLY_EASE}`; img.style.transform='none';
      }));
      setTimeout(()=>{ location.href=`product?id=${p.id}&from=hero`; }, FLY_MS+40);
    };
    (img.decode?img.decode():Promise.resolve()).then(start,start);
    return true;
  };
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    const a=e.target.closest('a[href*="product?id="]'); if(!a) return;
    const p=BOCCINI.byId(new URL(a.href,location.href).searchParams.get('id')), src=a._fly||a.querySelector('.ph img');
    if(p&&src&&BOCCINI.fly(p,src)) e.preventDefault();
  });
  addEventListener('pageshow',e=>{ if(!flying||!e.persisted) return;      // coming back with the browser's Back button
    flying.veil.remove(); flying.fadeEl.remove(); flying.img.remove(); flying.src.style.visibility=''; document.documentElement.classList.remove('flying'); flying=null; });
  // reveal on scroll
  BOCCINI.reveal=function(){
    const els=document.querySelectorAll('.rv:not(.in)');
    if(new URLSearchParams(location.search).has('nofx')||!('IntersectionObserver' in window)){ els.forEach(el=>el.classList.add('in')); return; }
    const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }),{threshold:0.12});
    els.forEach(el=>io.observe(el));
  };
})();

/* ==========================================================================
   Products dropdown (Dec 2026)
   - Turns the "Products" pill in the top nav into a dropdown with the
     4 categories and all 14 products. Products without their own page yet
     link to their section of the category page.
   - About 6 KB (2 KB gzipped), no images, no extra files or requests.
   - Desktop: opens on hover or keyboard focus. Mobile: tap "Products" to open,
     tap again (or outside) to close. Esc closes.
   ========================================================================== */
(function () {
  var CATS = [
    { href: '/chemical-peels', label: 'Peels', sub: 'Dewy Peel Series D1', items: [
      ['am', 'Dewy Peel AM Pro'], ['el', 'Dewy Peel EL Pro'], ['or', 'Dewy Peel OR Pro'],
      ['sb', 'Dewy Peel SB Pro'], ['neugel', 'Dewy Neu Gel']] },
    { href: '/skin-boosters', label: 'Skin Boosters', sub: 'Lumina PDRN and concentrates', items: [
      ['pdrn', 'Lumina PDRN'], ['hydrating', 'Lumina Ultra Hydrating'], ['radiance', 'Lumina Radiance Brightening']] },
    { href: '/facial-masks', label: 'Masks', sub: 'Powder and sheet masks', items: [
      ['spirulina', 'Spirulina Powder Mask'], ['hyocean', 'Hyocean Aquaring Mask'], ['hydromask', 'Bifida Peptide Hydro Mask']] },
    { href: '/treatment-essentials', label: 'Essentials', sub: 'Cleanser, toner and gel', items: [
      ['cleanser', 'Active Soothing Cleanser'], ['marine', 'Marine Soft Skin'], ['azulene', 'Dewy Glow Azulene Gel']] }
  ];
  window.BOCCINI_CATS = CATS;

  var CSS =
    '.dd{position:relative;display:inline-flex}' +
    '.dd>a::after{content:"";display:inline-block;width:6px;height:6px;margin-left:7px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-2px) rotate(45deg);transition:transform .2s}' +
    '.dd.open>a::after{transform:translateY(1px) rotate(-135deg)}' +
    '.dd-panel{position:absolute;top:calc(100% + 12px);left:0;transform:translateY(6px);width:min(760px,92vw);' +
      'display:grid;grid-template-columns:repeat(4,1fr);gap:22px;padding:24px 26px 20px;background:#fff;color:#1a1a1a;' +
      'border-radius:20px;box-shadow:0 18px 50px rgba(0,0,0,.14);opacity:0;visibility:hidden;transition:opacity .18s,transform .18s,visibility .18s;z-index:60;text-align:left}' +
    '.dd-panel::before{content:"";position:absolute;left:0;right:0;top:-14px;height:14px}' +
    '.dd.open .dd-panel{opacity:1;visibility:visible;transform:none}' +
    '.dd-panel a{color:inherit;text-decoration:none;background:none;padding:0;border:0;border-radius:0;white-space:normal}' +
    '.dd-cat{display:block;font-weight:600;font-size:15px;margin-bottom:2px}' +
    '.dd-sub{display:block;font-size:12px;opacity:.55;margin-bottom:10px}' +
    '.dd-col ul{list-style:none;margin:0;padding:0}' +
    '.dd-col li a{display:block;font-size:13.5px;padding:4px 0;opacity:.8}' +
    '.dd-panel a:hover,.dd-panel a:focus-visible{opacity:1;text-decoration:underline}' +
    '.dd-all{grid-column:1/-1;border-top:1px solid rgba(0,0,0,.08);padding-top:12px;font-size:13.5px;font-weight:600}' +
    '@media (max-width:760px){.dd{position:static}.dd-panel{position:fixed;top:64px;left:4vw!important;right:4vw;width:auto;transform:translateY(6px);' +
      'grid-template-columns:1fr 1fr;max-height:calc(100vh - 90px);overflow:auto;gap:18px;padding:20px}.dd.open .dd-panel{transform:none}}' +
    '@media (prefers-reduced-motion:reduce){.dd-panel,.dd>a::after{transition:none}}';

  function build() {
    var nav = document.getElementById('topnav');
    var link = nav && nav.querySelector('.pills a[href="products"], .pills a[href="/products"]');
    if (!link || link.parentNode.classList.contains('dd')) return !!link;

    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    var wrap = document.createElement('span'); wrap.className = 'dd';
    link.parentNode.insertBefore(wrap, link); wrap.appendChild(link);
    link.setAttribute('aria-haspopup', 'true'); link.setAttribute('aria-expanded', 'false');
    var here = location.pathname.replace(/\.html$/, '');
    if (CATS.some(function (c) { return c.href === here; })) link.classList.add('on');

    var panel = document.createElement('div'); panel.className = 'dd-panel'; panel.id = 'dd-products';
    link.setAttribute('aria-controls', panel.id);
    panel.innerHTML = CATS.map(function (c) {
      return '<div class="dd-col"><a class="dd-cat" href="' + c.href + '">' + c.label + '</a><span class="dd-sub">' + c.sub + '</span><ul>' +
        c.items.map(function (p) { var href = BOCCINI.byId(p[0]) ? '/product?id=' + p[0] : c.href + '#' + p[0]; return '<li><a href="' + href + '">' + p[1] + '</a></li>'; }).join('') + '</ul></div>';
    }).join('') + '<a class="dd-all" href="/products">View all products &rarr;</a>';
    wrap.appendChild(panel);

    var t, touch = false, wasOpen = false;
    function set(o) {
      if (o && !wrap.classList.contains('open')) {   // keep the panel inside the window
        panel.style.left = '0px';
        var over = panel.getBoundingClientRect().right - (window.innerWidth - 16);
        if (over > 0) panel.style.left = -over + 'px';
      }
      wrap.classList.toggle('open', o); link.setAttribute('aria-expanded', o ? 'true' : 'false');
    }
    wrap.addEventListener('mouseenter', function () { if (!touch) { clearTimeout(t); set(true); } });
    wrap.addEventListener('mouseleave', function () { if (!touch) t = setTimeout(function () { set(false); }, 120); });
    // Touch: first tap on "Products" opens the menu, second tap goes to the Products page.
    link.addEventListener('pointerdown', function (e) { touch = e.pointerType !== 'mouse'; wasOpen = wrap.classList.contains('open'); });
    link.addEventListener('click', function (e) {
      if (touch && !wasOpen) { e.preventDefault(); e.stopImmediatePropagation(); set(true); }
    }, true);
    wrap.addEventListener('focusin', function () { set(true); });
    wrap.addEventListener('focusout', function (e) { if (!wrap.contains(e.relatedTarget)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('open')) { set(false); link.focus(); } });
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) set(false); });
    return true;
  }

  if (!build()) {
    document.addEventListener('DOMContentLoaded', function () {
      if (build()) return;
      var n = 0, iv = setInterval(function () { if (build() || ++n > 20) clearInterval(iv); }, 100);
    });
  }
})();
