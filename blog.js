// Blog posts — edit this to add / update posts.
// Each post needs: slug, date, title, excerpt, readMore (URL), and optionally img (add an image to /images and reference it).

const posts = [
  {
    slug: "speed-first-seo-why-perf-matters",
    date: "2026-09-01",
    title: "Speed-first SEO: why Core Web Vitals still matter",
    excerpt: "A practical look at the relationship between page speed, user experience, and search ranking — and what I actually fix first when a site is slow.",
    readMore: "#",
    img: null
  },
  {
    slug: "crawlability-checklist-2026",
    date: "2026-08-14",
    title: "The crawlability checklist I run on every new site",
    excerpt: "From robots.txt to canonical tags, here's the systematic crawlability review I do before a site goes live — and the mistakes most teams miss.",
    readMore: "#",
    img: null
  },
  {
    slug: "structured-data-that-actually-works",
    date: "2026-07-28",
    title: "Structured data that actually works (without the hype)",
    excerpt: "JSON-LD is easy to add and harder to get right. Here's how to choose the right schema types and validate them without spending a week on it.",
    readMore: "#",
    img: null
  },
  {
    slug: "seo-vs-ux-no-win",
    date: "2026-07-09",
    title: "SEO vs UX: why it's not a choice",
    excerpt: "The old framing of 'optimize for bots or users' is a false tradeoff. Good SEO and good UX come from the same fundamentals — I explain why.",
    readMore: "#",
    img: null
  }
];

// Render posts into #blogList
function renderBlog() {
  const list = document.getElementById('blogList');
  if (!list) return;

  list.innerHTML = posts.map(p => {
    const imgTag = p.img
      ? `<img class="blog__post-img" src="${p.img}" alt="" loading="lazy">`
      : '';
    return `
      <article class="blog__post fade-in">
        ${imgTag}
        <span class="blog__date">${formatDate(p.date)}</span>
        <h3 class="blog__title"><a href="${p.readMore}">${p.title}</a></h3>
        <p class="blog__excerpt">${p.excerpt}</p>
        <a href="${p.readMore}" class="blog__read">Read more →</a>
      </article>
    `;
  }).join('');
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

// IntersectionObserver for fade-in on scroll
function initFadeIn() {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  renderBlog();
  // Small delay so CSS layout is settled before fade-in starts
  setTimeout(initFadeIn, 80);
});
