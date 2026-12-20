const header = document.querySelector('.site-header');
const sections = Array.from(header.querySelectorAll('nav a[href^="#"]'), link => ({
    link,
    heading: document.getElementById(link.hash.slice(1)),
}));

let activeSection;

function updateNavigation() {
    const headerBottom = Math.max(0, header.getBoundingClientRect().bottom);
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
    let current = sections.findLast(({ heading }) => heading.getBoundingClientRect().top <= headerBottom + 32);

    // On tall screens the last two links can land at the same scroll position.
    if (atBottom) {
        current = sections.find(({ heading }) =>
            heading.matches(':target') && heading.getBoundingClientRect().top >= headerBottom
        ) ?? sections.at(-1);
    }

    if (current === activeSection) return;
    activeSection?.link.removeAttribute('aria-current');
    current?.link.setAttribute('aria-current', 'location');
    activeSection = current;
}

window.addEventListener('scroll', updateNavigation);
window.addEventListener('resize', updateNavigation);
window.addEventListener('hashchange', updateNavigation);
window.addEventListener('pageshow', updateNavigation);
updateNavigation();
