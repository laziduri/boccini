#!/usr/bin/env python3
"""Build the blog from data/posts.json: blog.html (the list) and blog/<slug>.html (one page per post).

    python3 tools/cms/blog.py

Posts are written in the website editor (/admin, Blog) and saved in Supabase (cms_posts); tools/cms/pull.py copies them
into data/posts.json at publish. A post's body is plain text:
    a blank line starts a new paragraph
    "## " at the start of a line makes a heading, "### " a smaller one
    "- " at the start of a line makes a list item, "1. " a numbered one
    **words** are bold, [words](https://link) is a link
    a "## " heading with "questions" or "FAQ" in it starts an FAQ: each "### Question?" under it, with the
    paragraphs after it as the answer, is also written as FAQPage structured data for Google and AI assistants
The pages use the site's own menu, footer, fonts and styles, so they look like the rest of the website.
"""
import datetime, html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
POSTS = os.path.join(ROOT, "data", "posts.json")
SITE = "https://www.astera.com.sg"

# Google Analytics 4. Kept next to <meta charset> on every page this file writes, including posts published later.
GA_TAG = """<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-5JLJQE5Y1F"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-5JLJQE5Y1F');
</script>
<script>
  document.addEventListener('click', function (e) {
    var el = e.target, a = el && el.closest && el.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '', ev = '';
    if (a.classList.contains('wa') || /wa\\.me|api\\.whatsapp\\.com/i.test(h)) ev = 'whatsapp_click';
    else if (/^tel:/i.test(h)) ev = 'phone_click';
    else if (/^mailto:/i.test(h)) ev = 'email_click';
    if (ev) gtag('event', ev, { link_url: a.href, transport_type: 'beacon' });
  });
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!f || f.id !== 'enq') return;
    var name = f.elements.name, email = f.elements.email;
    if (name && email && name.value.trim() && email.value.trim()) gtag('event', 'generate_lead', { method: 'enquiry_form', transport_type: 'beacon' });
  });
</script>
"""

def load():
    try:
        with open(POSTS, encoding="utf-8") as f:
            posts = json.load(f)
    except Exception:
        posts = []
    out = []
    for p in posts if isinstance(posts, list) else []:
        if not p.get("slug") or not p.get("title") or p.get("published") is False:
            continue
        p["slug"] = re.sub(r"[^a-z0-9-]+", "-", str(p["slug"]).lower()).strip("-")
        out.append(p)
    return sorted(out, key=lambda p: str(p.get("date") or ""), reverse=True)


def inline(s):
    s = html.escape(s, quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\[([^\]]+)\]\((https?://[^)\s]+|[\w./#?=&-]+)\)",
               lambda m: f'<a href="{html.escape(m.group(2), quote=True)}"{" target=\"_blank\" rel=\"noopener\"" if m.group(2).startswith("http") else ""}>{m.group(1)}</a>', s)
    return s


def body_html(text):
    out, para, items, kind = [], [], [], "ul"
    def lst():
        nonlocal items
        if items:
            out.append(f"<{kind}>" + "".join(f"<li>{inline(i)}</li>" for i in items) + f"</{kind}>")
            items = []
    def flush():
        nonlocal para
        if para:
            out.append("<p>" + inline(" ".join(para)) + "</p>")
            para = []
        lst()
    for raw in str(text or "").replace("\r\n", "\n").split("\n"):
        line = raw.strip()
        if not line:
            flush(); continue
        if line.startswith("### "):
            flush(); out.append("<h3>" + inline(line[4:].strip()) + "</h3>"); continue
        if line.startswith("## "):
            flush(); out.append("<h2>" + inline(line[3:].strip()) + "</h2>"); continue
        num = re.match(r"\d+[.)] ", line)
        if line.startswith(("- ", "• ")) or num:
            k = "ol" if num else "ul"
            if para:
                out.append("<p>" + inline(" ".join(para)) + "</p>"); para = []
            if items and k != kind:
                lst()
            kind = k
            items.append(line[num.end():].strip() if num else line[2:].strip()); continue
        lst()
        para.append(line)
    flush()
    # the site uses clean web addresses (/contact, not /contact.html), so links typed into a post are tidied the same way
    return re.sub(r'href="(?:\.\./|/)?(index|products|product|about|contact|blog)\.html', lambda m: 'href="' + ("./" if m.group(1) == "index" else m.group(1)),
                  "\n      ".join(out))


def plain(s):
    """a line of post text without its **bold** and [link](...) markup, for structured data"""
    s = re.sub(r"\*\*(.+?)\*\*", r"\1", s)
    return re.sub(r"\[([^\]]+)\]\([^)\s]+\)", r"\1", s).strip()


def faqs(text):
    """the questions and answers in a post's FAQ section (see the top of this file)"""
    out, inside, q, ans = [], False, None, []
    def done():
        if q and ans:
            out.append((q, " ".join(ans)))
    for raw in str(text or "").replace("\r\n", "\n").split("\n"):
        line = raw.strip()
        if line.startswith("## ") and not line.startswith("### "):
            done(); q, ans = None, []
            inside = bool(re.search(r"question|faq", line, re.I)); continue
        if not inside:
            continue
        if line.startswith("### "):
            done(); q, ans = plain(line[4:]), []; continue
        if q and line:
            ans.append(plain(line[2:] if line.startswith(("- ", "• ")) else line))
    done()
    return out


def nice_date(d):
    try:
        return datetime.date.fromisoformat(str(d)[:10]).strftime("%-d %B %Y")
    except Exception:
        return str(d or "")


def stamp():
    """the cache stamp the other pages use for the shared files, so the blog loads the same versions"""
    try:
        with open(os.path.join(ROOT, "index.html"), encoding="utf-8") as f:
            m = re.search(r"site\.css\?v=(\d+)", f.read())
            return m.group(1) if m else "1"
    except Exception:
        return "1"


def org_ld():
    """the Organization / Brand / WebSite structured data, copied from the home page so every page carries the same block"""
    try:
        with open(os.path.join(ROOT, "index.html"), encoding="utf-8") as f:
            m = re.search(r'<script type="application/ld\+json" id="org-ld">.*?</script>\n', f.read(), re.S)
            return m.group(0) if m else ""
    except Exception:
        return ""


def head(title, desc, base="", canonical="", image="", og_title="", kind="website"):
    v = stamp()
    image = image or SITE + "/assets/og-image.jpg"
    og = (f'<meta property="og:type" content="{kind}">\n<meta property="og:site_name" content="Boccini">\n'
          f'<meta property="og:title" content="{html.escape(og_title or title, quote=True)}">\n'
          f'<meta property="og:description" content="{html.escape(desc, quote=True)}">\n'
          + (f'<meta property="og:url" content="{canonical}">\n' if canonical else "")
          + f'<meta property="og:image" content="{html.escape(image, quote=True)}">\n<meta name="twitter:card" content="summary_large_image">\n'
          + (f'<link rel="canonical" href="{canonical}">\n' if canonical else "")
          + '<link rel="icon" href="/favicon.ico" sizes="48x48">\n<link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/icon-32.png">\n<link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/icon-192.png">\n<link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">\n<meta name="theme-color" content="#1c2a4a">\n')
    return f"""<!doctype html>
<html lang="en-SG">
<head>
<meta charset="utf-8">
{GA_TAG}<meta name="viewport" content="width=device-width, initial-scale=1">
<script>try{{if(sessionStorage.getItem("bpt")){{sessionStorage.removeItem("bpt");document.documentElement.classList.add("pt-in")}}}}catch(e){{}}</script>
{base}<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc, quote=True)}">
{og}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,300..600,0..100,0&family=DM+Sans:opsz,wght@9..40,300..600&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,300..600,0..100,0&family=DM+Sans:opsz,wght@9..40,300..600&display=swap"></noscript>
<link rel="stylesheet" href="assets/site.css?v={v}">
<link rel="preload" as="style" href="assets/cms-fonts.css?v={v}" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="assets/cms-fonts.css?v={v}"></noscript>
<script defer src="assets/cms-media.js?v={v}"></script>
{org_ld()}</head>"""


def foot():
    v = stamp()
    return f"""<div id="footer"></div>

<script src="assets/products.js?v={v}"></script>
<script src="assets/layout.js?v={v}"></script>
<script>BOCCINI.reveal();</script>
</body>
</html>
"""


def cover_src(p):
    c = str(p.get("cover") or "").strip()
    return c.lstrip("/") if c.startswith("/assets/") else c


def build():
    posts = load()
    # the list
    cards = "\n".join(f"""    <a class="bcard rv" href="blog/{p['slug']}">
      <span class="bcard__img">{f'<img src="{html.escape(cover_src(p), quote=True)}" alt="" loading="lazy">' if cover_src(p) else ''}</span>
      <span class="bcard__date">{html.escape(nice_date(p.get('date')))}</span>
      <span class="bcard__title">{html.escape(p['title'])}</span>
      <span class="bcard__ex">{html.escape(p.get('excerpt') or '')}</span>
      <span class="bcard__more">Read the post <span>→</span></span>
    </a>""" for p in posts)
    page = head("Blog: Peels, PDRN Boosters & Masks for Clinics | Boccini",
                "Notes on chemical peels, PDRN skin boosters and post-treatment masks, written for clinics and skin professionals in Singapore.",
                canonical=SITE + "/blog", og_title="Blog: Peels, PDRN Boosters & Masks for Clinics") + f"""
<body data-page="blog">

<section class="bhead">
  <h1 class="rv">Blog.</h1>
  <p class="rv d1">Notes on peels, boosters and masks for clinics and skin professionals.</p>
</section>

<section class="blist">
{cards if cards else '  <p class="bempty">New posts are on their way.</p>'}
</section>

""" + foot()
    with open(os.path.join(ROOT, "blog.html"), "w", encoding="utf-8") as f:
        f.write(page)
    # one page per post (in blog/, with <base> pointing at the site root so the menu, styles and photos all resolve)
    os.makedirs(os.path.join(ROOT, "blog"), exist_ok=True)
    keep = set()
    for i, p in enumerate(posts):
        slug = p["slug"]; keep.add(slug + ".html")
        nxt = posts[(i + 1) % len(posts)] if len(posts) > 1 else None
        img = cover_src(p)
        full_img = img if img.startswith("http") else (SITE + "/" + img if img else "")
        desc = p.get("excerpt") or p["title"]
        url = f"{SITE}/blog/{slug}"
        art = {"@type": "BlogPosting", "@id": url + "#article", "headline": p["title"], "datePublished": str(p.get("date") or "")[:10],
               "dateModified": str(p.get("updated") or p.get("updated_at") or p.get("date") or "")[:10],
               "description": desc, "image": full_img or None, "inLanguage": "en-SG",
               "author": {"@id": SITE + "/#organization"}, "publisher": {"@id": SITE + "/#organization"},
               "mainEntityOfPage": url}
        qa = faqs(p.get("body"))
        graph = [art] + ([{"@type": "FAQPage", "@id": url + "#faq", "url": url, "inLanguage": "en-SG",
                           "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in qa]}] if qa else [])
        ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
        page = head(f"{p['title']} | Boccini", desc, base='<base href="../">\n', canonical=f"{SITE}/blog/{slug}", image=full_img,
                    og_title=p["title"], kind="article") + f"""
<body data-page="blog">

<article class="post">
  <header class="post__head">
    <a class="post__back" href="blog">← All posts</a>
    <span class="post__date">{html.escape(nice_date(p.get('date')))}</span>
    <h1 class="rv">{html.escape(p['title'])}</h1>
    {f'<p class="post__dek rv d1">{html.escape(p["excerpt"])}</p>' if p.get('excerpt') else ''}
  </header>
  {f'<figure class="post__cover rv d1"><img src="{html.escape(img, quote=True)}" alt=""></figure>' if img else ''}
  <div class="post__body">
      {body_html(p.get('body'))}
  </div>
  <aside class="post__cta">
    <h2>Bring Boccini into your treatment room.</h2>
    <p>Tell us about your clinic and the treatments you run. We will come back with protocols, pricing and samples.</p>
    <a class="btn solid" href="contact">Enquire <span>→</span></a>
  </aside>
  {f'<a class="post__next" href="blog/{nxt["slug"]}"><span>Next post</span><b>{html.escape(nxt["title"])}</b></a>' if nxt else ''}
</article>
<script type="application/ld+json">{ld}</script>

""" + foot()
        with open(os.path.join(ROOT, "blog", slug + ".html"), "w", encoding="utf-8") as f:
            f.write(page)
    # posts taken down in the editor: their pages go too
    for fn in os.listdir(os.path.join(ROOT, "blog")):
        if fn.endswith(".html") and fn not in keep:
            os.remove(os.path.join(ROOT, "blog", fn))
    print(f"blog: {len(posts)} posts")
    sitemap(posts)
    llms(posts)


# the pages search engines should find; the product pages come from assets/products.js, the posts from data/posts.json
PAGES = ["/", "/products", "/chemical-peels", "/skin-boosters", "/facial-masks", "/treatment-essentials", "/about", "/contact", "/blog", "/professional-skincare-distributor-singapore", "/needle-less-aesthetic-treatment-singapore", "/home-based-beauty-skincare-supplier-singapore"]
# Simplified Chinese core pages live under /zh/. Blog stays English, so it is not mirrored here.
ZH_PAGES = ["/zh", "/zh/products", "/zh/chemical-peels", "/zh/skin-boosters", "/zh/facial-masks", "/zh/treatment-essentials", "/zh/about", "/zh/contact", "/zh/professional-skincare-distributor-singapore", "/zh/needle-less-aesthetic-treatment-singapore", "/zh/home-based-beauty-skincare-supplier-singapore"]


def sitemap(posts):
    try:
        with open(os.path.join(ROOT, "assets", "products.js"), encoding="utf-8") as f:
            ids = re.findall(r"\bid:'([a-z0-9-]+)', no:", f.read())
    except Exception:
        ids = []
    urls = [f"  <url><loc>{SITE}{u}</loc></url>" for u in PAGES]
    urls += [f"  <url><loc>{SITE}/product?id={i}</loc></url>" for i in ids]
    urls += [f"  <url><loc>{SITE}{u}</loc></url>" for u in ZH_PAGES]
    urls += [f"  <url><loc>{SITE}/zh/product?id={i}</loc></url>" for i in ids]
    for p in posts:
        d = str(p.get("updated") or p.get("date") or "")[:10]
        lm = f"<lastmod>{d}</lastmod>" if re.fullmatch(r"\d{4}-\d{2}-\d{2}", d) else ""
        urls.append(f"  <url><loc>{SITE}/blog/{p['slug']}</loc>{lm}</url>")
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "\n".join(urls) + "\n</urlset>\n"
    with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write(xml)


def llms(posts):
    """keep the "## Blog" list in llms.txt (the plain-text guide for AI assistants) in step with the published posts"""
    path = os.path.join(ROOT, "llms.txt")
    try:
        with open(path, encoding="utf-8") as f:
            txt = f.read()
    except Exception:
        return
    lines = "\n".join(f"- [{p['title']}]({SITE}/blog/{p['slug']})" + (f": {p['excerpt']}" if p.get("excerpt") else "") for p in posts)
    block = "## Blog\n\n" + (lines or f"- [Blog]({SITE}/blog): notes for clinics and skin professionals.") + "\n"
    m = re.search(r"^## Blog\n.*?(?=^## |\Z)", txt, re.S | re.M)
    txt = txt[:m.start()] + block + ("\n" if txt[m.end():] else "") + txt[m.end():] if m else txt.rstrip("\n") + "\n\n" + block
    with open(path, "w", encoding="utf-8") as f:
        f.write(txt)


if __name__ == "__main__":
    build()
