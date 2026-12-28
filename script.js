// Small extras. The page and its switches also work without this file.
const views = document.querySelectorAll('input[name="view"]');

function applyView(view, switched) {
    // show the matching reviews first (the visitor can still switch them)
    document.getElementById(view === 'nanny' ? 'r-chuvy' : 'r-rodiny').checked = true;

    // keep the view in the address, so ?view=nanny can be shared and reloaded
    const url = new URL(location.href);
    if (view === 'nanny') url.searchParams.set('view', 'nanny');
    else url.searchParams.delete('view');
    if (switched) url.hash = '';
    try { history.replaceState(null, '', url); } catch { /* local preview */ }

    // keep the view when changing the language
    document.querySelectorAll('.lang a').forEach(a => {
        a.href = a.getAttribute('href').split('?')[0] + (view === 'nanny' ? '?view=nanny' : '');
    });
}

const start = new URLSearchParams(location.search).get('view') === 'nanny' ? 'nanny' : 'family';
views.forEach(input => {
    input.checked = input.value === start;
    input.addEventListener('change', () => {
        applyView(input.value, true);
        // no-op when switching in the hero; from the bottom of the page it returns to the top
        window.scrollTo({ top: 0 });
    });
});
applyView(start);

// underline the menu link of the section on screen
const links = [...document.querySelectorAll('.site-header nav a')];
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        const link = links.find(a => a.hash === '#' + entry.target.id);
        if (link) link.classList.toggle('active', entry.isIntersecting);
    });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
