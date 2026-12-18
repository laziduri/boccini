/* Boccini product catalogue — single source of truth for every page. */
window.BOCCINI = {
  products: [
    {
      id:'pdrn', no:'01', kind:'vial', shelf:false,
      cat:'skin-boosters', seoTitle:'Lumina PDRN Skin Booster, 10,000 ppm PDRN | Boccini',
      seoDesc:'Regenerative skin booster with PDRN at 10,000 ppm, probiotic ferment lysates and 7 peptides. For damaged and aging skin and recovery after peels or laser.',
      benefits:[['helix','Regeneration'],['mesh','Collagen'],['pulse','Recovery']],
      series:'Lumina', line:'Lumina Skin Booster', name:'PDRN', title:'Lumina Skin Booster — PDRN',
      accent:'#e8962a', size:'30ml', isNew:true,
      short:'A regenerative booster for damaged and aging skin. PDRN and probiotic lysates rebuild resilience after peels and laser.',
      long:'A targeted regenerative concentrate formulated to support cellular renewal and structural integrity. Infused with PDRN and probiotic ferment lysates, it enhances skin recovery processes, stimulates collagen activity, and improves overall resilience.',
      suited:['Damaged skin','Aging skin'],
      ingredients:['PDRN (10,000 ppm)','Lactobacillus & Bifida ferment lysate','7 Peptides'],
      feel:'Smoother, more balanced, and visibly renewed',
      apply:'Apply evenly after toning. Suitable for use alongside MTS treatments or as a preparatory step before advanced procedures. Ideal for post-treatment recovery, particularly after peels or laser. For enhanced results, follow with a mask to support deeper restoration and absorption.',
      spec1:'Damaged · Aging', spec2:'PDRN 10,000 ppm',
      pairs:['spirulina','hyocean','am']
    },
    {
      id:'am', no:'02', kind:'vial', shelf:true,
      cat:'chemical-peels', seoTitle:'Dewy Peel AM Pro: Mild PHA Peel for Sensitive Skin | Boccini',
      seoDesc:'A mild gluconolactone (PHA) and lactobionic acid peel for sensitive, dry and barrier-impaired skin. Refines texture without irritation. For professionals.',
      tag:'No-downtime peel',
      benefits:[['leaf','Calming'],['shield','Barrier'],['drop','Hydration']],
      series:'Dewy Peel', line:'Dewy Peel Series (D1)', name:'AM Pro', title:'Dewy Peel Series (D1) — AM Pro',
      accent:'#4a9de0', size:'30ml', isNew:true,
      short:'A mild PHA peel for sensitive and dry skin. Refines texture without irritation and keeps the barrier calm.',
      long:'A mild resurfacing solution formulated with gluconolactone (PHA) to refine texture while preserving skin integrity. Designed for compromised or sensitive skin, it supports gradual exfoliation without irritation, reinforcing the skin barrier while restoring hydration balance.',
      suited:['Sensitive skin','Dry skin','Barrier-impaired skin'],
      ingredients:['Gluconolactone (PHA)','Lactobionic Acid'],
      feel:'Calm, hydrated, and comfortably refined with no tightness',
      apply:'Apply evenly after cleansing. Suitable as a first-step peel for sensitive skin or as a preparatory phase before stronger treatments. Can be used to maintain skin stability between procedures.',
      spec1:'Sensitive · Dry', spec2:'Gluconolactone PHA',
      pairs:['pdrn','hyocean','el']
    },
    {
      id:'sb', no:'03', kind:'vial', shelf:true,
      cat:'chemical-peels', seoTitle:'Dewy Peel SB Pro: Salicylic Peel for Acne Skin | Boccini',
      seoDesc:'Salicylic (BHA) and glycolic (AHA) acid peel for oily, acne-prone skin and congested pores. Clears pores and regulates oil. For clinic acne protocols.',
      tag:'No-downtime peel',
      benefits:[['pores','Clear pores'],['oil','Oil control'],['layers','Refined texture']],
      series:'Dewy Peel', line:'Dewy Peel Series (D1)', name:'SB Pro', title:'Dewy Peel Series (D1) — SB Pro',
      accent:'#8fbf3f', size:'30ml', isNew:true,
      short:'Salicylic and glycolic acids clear congested pores and regulate oil for visibly clearer skin.',
      long:'A targeted exfoliating complex combining salicylic acid (BHA) and glycolic acid (AHA) to deeply cleanse pores and regulate excess sebum. Designed to address congestion, breakouts, and uneven texture while improving overall skin clarity.',
      suited:['Oily skin','Acne-prone skin','Congested pores'],
      ingredients:['Salicylic Acid (BHA)','Glycolic Acid (AHA)'],
      feel:'Purified, smoother, and visibly clearer with reduced oiliness',
      apply:'Apply evenly after cleansing. Ideal for acne-focused treatments or oily skin protocols.',
      spec1:'Oily · Acne-prone', spec2:'Salicylic + Glycolic',
      pairs:['spirulina','pdrn','or']
    },
    {
      id:'el', no:'04', kind:'vial', shelf:true,
      cat:'chemical-peels', seoTitle:'Dewy Peel EL Pro: Lactic Acid Peel for Fine Lines | Boccini',
      seoDesc:'A lactic and glycolic acid peel for aging, dehydrated skin. Softens fine lines while keeping skin hydrated. A mid-strength professional resurfacing peel.',
      tag:'No-downtime peel',
      benefits:[['waves','Smoothing'],['drop','Hydration'],['sparkle','Radiance']],
      series:'Dewy Peel', line:'Dewy Peel Series (D1)', name:'EL Pro', title:'Dewy Peel Series (D1) — EL Pro',
      accent:'#e0748f', size:'30ml', isNew:true,
      short:'A lactic acid peel that renews and softens fine lines while keeping skin plump and hydrated.',
      long:'A lactic acid-based resurfacing solution that gently exfoliates while delivering hydration. Designed to improve skin elasticity, soften fine lines, and enhance radiance without compromising moisture levels.',
      suited:['Aging skin','Fine lines','Dehydrated skin'],
      ingredients:['Lactic Acid (AHA)','Glycolic Acid (AHA)'],
      feel:'Plump, supple, and softly renewed with improved smoothness',
      apply:'Apply evenly after cleansing. Suitable for anti-aging treatments or as a mid-strength peel for skin renewal while maintaining hydration.',
      spec1:'Aging · Dehydrated', spec2:'Lactic + Glycolic',
      pairs:['pdrn','hyocean','am']
    },
    {
      id:'or', no:'05', kind:'vial', shelf:true,
      cat:'chemical-peels', seoTitle:'Dewy Peel OR Pro: Mandelic Peel for Pigmentation | Boccini',
      seoDesc:'Mandelic and tranexamic acid peel for pigmentation, uneven tone and dull skin. Brightens gradually over repeated sessions. For brightening protocols.',
      tag:'No-downtime peel',
      benefits:[['sun','Even tone'],['sparkle','Brightening'],['leaf','Comfort']],
      series:'Dewy Peel', line:'Dewy Peel Series', name:'OR Pro', title:'Dewy Peel Series — OR Pro',
      accent:'#e8b63a', size:'30ml', isNew:true,
      short:'Mandelic and tranexamic acids even out tone and lift dullness, gently, over repeated sessions.',
      long:'A dual-action formulation combining mandelic acid and tranexamic acid to target pigmentation, uneven tone, and dullness. Supports gradual brightening while maintaining skin comfort and clarity.',
      suited:['Hyperpigmentation','Uneven tone','Dull skin'],
      ingredients:['Mandelic Acid (AHA)','Tranexamic Acid'],
      feel:'Brighter, more even, and visibly refined',
      apply:'Apply evenly after cleansing. Ideal for pigmentation-focused treatments or as part of a brightening protocol. Suitable for gradual tone correction over repeated sessions.',
      spec1:'Pigmentation · Dull', spec2:'Mandelic + Tranexamic',
      pairs:['pdrn','spirulina','sb']
    },
    {
      id:'spirulina', no:'06', kind:'jar', shelf:false,
      cat:'facial-masks', seoTitle:'Spirulina Powder Mask for Post-Treatment Skin | Boccini',
      seoDesc:'Powder mask with spirulina, centella, chamomile and hydrolyzed collagen. Calms heat-stressed skin and redness after a peel or booster. For clinics.',
      benefits:[['leaf','Calming'],['drop','Hydration'],['pulse','Recovery']],
      series:'Mask', line:'Treatment Mask', name:'Spirulina Powder Mask', title:'Spirulina Powder Mask',
      accent:'#3f8f6b', size:'', isNew:false,
      short:'Deep hydration that calms heat-stressed skin and settles redness after treatment.',
      long:'Delivers deep hydration while calming heat-stressed skin and reducing visible redness and discomfort. Supports skin recovery and reinforces the natural regeneration process for a more balanced, restored complexion.',
      suited:['Post-treatment skin','Redness','Heat-stressed skin'],
      ingredients:['Spirulina Platensis Powder','Centella Asiatica Extract','Chamomilla Recutita Extract','Hydrolyzed Collagen','Achillea Millefolium Flower Extract'],
      feel:'Calm, refined, and visibly restored',
      apply:'Mix the powder and apply as a mask after a peel or booster to cool, calm and support recovery.',
      spec1:'Post-treatment · Redness', spec2:'Spirulina + Centella',
      pairs:['pdrn','sb','or']
    },
    {
      id:'hyocean', no:'07', kind:'jar', shelf:false,
      cat:'facial-masks', seoTitle:'Hyocean Aquaring Mask: Hydrating Collagen Mask | Boccini',
      seoDesc:'Hydrolyzed collagen mask for sustained hydration and barrier support. Used after a peel or booster on dehydrated or dry skin. For skin professionals.',
      benefits:[['drop','Hydration'],['shield','Barrier'],['waves','Smoothing']],
      series:'Mask', line:'Treatment Mask', name:'Hyocean Aquaring Mask', title:'Hyocean Aquaring Mask',
      accent:'#3f7fbf', size:'', isNew:false,
      short:'Sustained hydration that helps skin hold moisture and leaves it smoother and more supple.',
      long:'Delivers sustained hydration while improving the skin’s ability to retain moisture, helping to restore balance and comfort. Supports barrier function and enhances overall skin texture, leaving the complexion smoother, more supple, and visibly refreshed.',
      suited:['Dehydrated skin','Dry skin','Barrier support'],
      ingredients:['Hydrolyzed Collagen'],
      feel:'Smoother, more supple, and comfortably hydrated',
      apply:'Apply as a mask after a peel or booster to rehydrate and support the barrier.',
      spec1:'Dehydrated · Dry', spec2:'Hydrolyzed Collagen',
      pairs:['pdrn','am','el']
    }
  ],

  /* thin line icons, 48x48 viewBox, stroke uses currentColor */
  icons:{
    helix:'<path d="M16 6c0 12 16 12 16 24s-16 12-16 12M32 6c0 12-16 12-16 24s16 12 16 12M17 14h14M15 24h18M17 34h14"/>',
    mesh:'<path d="M8 16h32M8 32h32M16 8v32M32 8v32"/><circle cx="16" cy="16" r="2.2"/><circle cx="32" cy="16" r="2.2"/><circle cx="16" cy="32" r="2.2"/><circle cx="32" cy="32" r="2.2"/>',
    pulse:'<path d="M6 24h9l4-10 6 20 5-14 3 4h9"/>',
    leaf:'<path d="M38 10C20 10 10 20 10 38c18 0 28-10 28-28zM10 38c8-8 14-14 20-20"/>',
    shield:'<path d="M24 6l15 5v12c0 9-6 16-15 19C15 39 9 32 9 23V11z"/><path d="M17 24l5 5 9-10"/>',
    drop:'<path d="M24 6s13 14 13 23a13 13 0 0 1-26 0C11 20 24 6 24 6z"/><path d="M18 30a6 6 0 0 0 6 5"/>',
    pores:'<circle cx="24" cy="24" r="16"/><circle cx="18" cy="20" r="1.6"/><circle cx="27" cy="17" r="1.6"/><circle cx="31" cy="26" r="1.6"/><circle cx="22" cy="29" r="1.6"/>',
    oil:'<path d="M24 8s11 12 11 19a11 11 0 0 1-22 0c0-7 11-19 11-19z"/><path d="M8 40L40 8"/>',
    layers:'<path d="M24 8l16 8-16 8-16-8z"/><path d="M8 24l16 8 16-8M8 32l16 8 16-8"/>',
    waves:'<path d="M6 16c6 0 6-4 12-4s6 4 12 4 6-4 12-4M6 26c6 0 6-4 12-4s6 4 12 4 6-4 12-4M6 36c6 0 6-4 12-4s6 4 12 4 6-4 12-4"/>',
    sparkle:'<path d="M24 6v12M24 30v12M6 24h12M30 24h12M24 18l6 6-6 6-6-6z"/>',
    sun:'<circle cx="24" cy="24" r="8"/><path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2"/>'
  },
  icon(name){ return `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${this.icons[name]||''}</svg>`; },
  fullName(p){ return p.kind==='jar' ? p.name : `${p.series} ${p.name}`; },
  card(p,i=0,extra=''){ return `
  <a class="card rv ${p.kind} ${extra} d${i%4}" href="product?id=${p.id}">
    <div class="pic"><span class="ph"><img src="${this.image(p,360)}" width="360" height="566" alt="${p.title}" loading="lazy" decoding="async"></span></div>
    <div class="name">${this.fullName(p)}</div>
    <div class="sub">${p.suited.slice(0,2).join(', ')}</div>
  </a>`; },
  byId(id){ return this.products.find(p=>p.id===id); },
  // w = 360 (cards, small rows) or 700 (the Products shelf, phones); no w = the full 1400 px bottle
  image(p,w){ return `assets/bottles/${p.id}${w?'-'+w:''}.webp`; }
};
