// Blog posts — edit this to add / update posts.
// Each post needs: slug, date, title, excerpt, readMore (URL), and optionally img (add an image to /images and reference it).

const posts = [
  {
    slug: "speed-first-seo-why-perf-matters",
    date: "2026-09-01",
    title: "Placeholder Post A",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    readMore: "#",
    img: null
  },
  {
    slug: "crawlability-checklist-2026",
    date: "2026-08-14",
    title: "Placeholder Post B",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    readMore: "#",
    img: null
  },
  {
    slug: "structured-data-that-actually-works",
    date: "2026-07-28",
    title: "Placeholder Post C",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    readMore: "#",
    img: null
  },
  {
    slug: "seo-vs-ux-no-win",
    date: "2026-07-09",
    title: "Placeholder Post D",
    excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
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
