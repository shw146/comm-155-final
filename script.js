/*
═══════════════════════════════════════════════════════════════════
  script.js — Field Report Blog JavaScript
  Linked by: index.html (deferred, runs after the DOM is parsed)
  Responsibilities:
    1. Reading progress bar — fills as the user scrolls
    2. Photo upload handler — replaces placeholders with real images
═══════════════════════════════════════════════════════════════════
*/


/*
────────────────────────────────────────────────
1. READING PROGRESS BAR
────────────────────────────────────────────────
How it works:
  • We listen for the 'scroll' event on the window.
  • We calculate what fraction of the scrollable
    distance the user has covered.
  • We set that fraction (0–100%) as the width of
    the amber progress bar at the top of the page.
────────────────────────────────────────────────
*/
const progressBar = document.getElementById('progress-bar');

function updateProgressBar() {
  /* Total scrollable distance = full page height minus the
     visible viewport height. When scrollY equals this value,
     the user is at the very bottom of the page. */
  const scrollableHeight = document.documentElement.scrollHeight
                         - window.innerHeight;

  /* Guard against divide-by-zero on very short pages */
  if (scrollableHeight <= 0) {
    progressBar.style.width = '100%';
    return;
  }

  /* Convert scroll position to a 0–100 percentage */
  const progress = (window.scrollY / scrollableHeight) * 100;

  /* Apply it to the bar element */
  progressBar.style.width = progress + '%';
}

/* Run once on load in case the page is pre-scrolled (e.g. on refresh) */
updateProgressBar();

/* Update on every scroll event */
window.addEventListener('scroll', updateProgressBar, { passive: true });