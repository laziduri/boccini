/* Boccini — shared nav and footer for every page, plus reveal-on-scroll. Load after products.js. */
(function(){
  const page=document.body.dataset.page||'', P=BOCCINI.products;
  const on=k=>page===k?' on':'';
  document.body.insertAdjacentHTML('afterbegin',`
<header class="topnav${page==='home'?' dark':''}" id="topnav">
  <a class="brand" href="index.html">BOCCIN<i>I</i></a>
  <nav class="pills"><a class="${on('products').trim()}" href="products.html">Products</a><a class="${on('about').trim()}" href="about.html">About us</a><a class="hot" href="contact.html">Enquire</a></nav>
</header>`);
  const link=p=>`<li><a href="product.html?id=${p.id}">${BOCCINI.fullName(p)}</a></li>`;
  const slot=document.getElementById('footer');
  if(slot) slot.outerHTML=`
<footer class="foot">
  <div class="foot-cols">
    <div class="foot-brand"><a class="brand" href="index.html">BOCCIN<i>I</i></a><p>A bottle of choice. Precision skincare, designed for the right moment.</p><a class="btn" href="contact.html">Enquire <span>→</span></a></div>
    <div><h4>Dewy Peel</h4><ul>${P.filter(p=>p.shelf).map(link).join('')}</ul></div>
    <div><h4>More products</h4><ul>${P.filter(p=>!p.shelf).map(link).join('')}<li><a href="products.html#range">All products</a></li></ul></div>
    <div><h4>Boccini</h4><ul><li><a href="index.html">Home</a></li><li><a href="products.html">Products</a></li><li><a href="about.html">About us</a></li><li><a href="contact.html">Enquire</a></li></ul></div>
  </div>
  <div class="foot-base"><span>© 2026 Boccini. All rights reserved.</span><span>A bottle of choice</span></div>
</footer>`;
  // inner pages: the nav gains a soft white backing once the page scrolls (the home and products pages manage their own)
  const nav=document.getElementById('topnav');
  if(!document.body.dataset.navManual){ const f=()=>nav.classList.toggle('solid',scrollY>30); addEventListener('scroll',f,{passive:true}); f(); }
  // Opening a product: the bottle that was clicked grows and travels into the product page's hero pose, then the page swaps.
  // The pose must mirror --peek-h / --peek-top in site.css.
  const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches, FLY_MS=950, FLY_EASE='cubic-bezier(.7,0,.2,1)';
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
      setTimeout(()=>{ location.href=`product.html?id=${p.id}&from=hero`; }, FLY_MS+40);
    };
    (img.decode?img.decode():Promise.resolve()).then(start,start);
    return true;
  };
  document.addEventListener('click',e=>{
    if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey) return;
    const a=e.target.closest('a[href*="product.html?id="]'); if(!a) return;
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
