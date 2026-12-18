# Boccini

Marketing website for Boccini professional skincare: the Dewy Peel series (AM, SB, EL and OR Pro), Lumina PDRN, and the Spirulina and Hyocean masks.

Plain HTML, CSS and JavaScript with no build step.

## Pages

- `index.html`: home
- `products.html`: the range
- `product.html?id=…`: one page per product (`am`, `sb`, `el`, `or`, `pdrn`, `spirulina`, `hyocean`)
- `about.html`: about us
- `contact.html`: enquiry form
- `chemical-peels.html`, `skin-boosters.html`, `facial-masks.html`, `treatment-essentials.html`: category pages (all 14 catalogue products, with FAQs and structured data)

`sitemap.xml` and the Blog list in `llms.txt` are rebuilt by `tools/cms/blog.py` on every publish. After adding or replacing a bottle or photo, run `tools/resize-images.mjs` to make the smaller WebP copies.

Product data lives in `assets/products.js`; the shared nav and footer are in `assets/layout.js`.

## Run locally

```bash
python3 -m http.server 6123
```

Then open http://localhost:6123.
