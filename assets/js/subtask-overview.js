(() => {
    const figure = document.querySelector('.subtask-overview');
    if (!figure) return;

    const articlePreview = figure.querySelector('.article-preview');
    const prompt = articlePreview.textContent;
    const popup = figure.querySelector('.source-preview');
    const controls = figure.querySelectorAll('[data-preview]');
    let pinned = null;

    function preview(trigger) {
        const key = trigger && trigger.dataset.preview;
        const source = trigger && document.getElementById('overview-' + key);
        const article = source && source.dataset.title;
        const caption = article ? article + ' · ID ' + key.slice('article-'.length) : prompt;
        if (articlePreview.textContent !== caption) articlePreview.textContent = caption;

        figure.querySelectorAll('.highlighted').forEach(el => el.classList.remove('highlighted'));
        popup.hidden = true;
        if (!source) return;

        if (article) articlePreview.classList.add('highlighted');
        source.classList.add('highlighted');
        controls.forEach(control => {
            if (control.dataset.preview === key) control.classList.add('highlighted');
        });

        // Keep the source readable when the full example extends above the viewport.
        const bounds = (article ? articlePreview : source).getBoundingClientRect();
        if (bounds.top >= 0 && bounds.bottom <= window.innerHeight) return;
        popup.textContent = article ? articlePreview.textContent : source.textContent;
        popup.hidden = false;
        const anchor = trigger.getBoundingClientRect();
        const above = anchor.top - popup.offsetHeight - 6;
        popup.style.top = (above >= 0 ? above : anchor.bottom + 6) - figure.getBoundingClientRect().top + 'px';
    }

    function pin(button) {
        if (pinned) pinned.setAttribute('aria-pressed', 'false');
        pinned = button;
        if (pinned) pinned.setAttribute('aria-pressed', 'true');
        preview(pinned);
    }

    controls.forEach(control => {
        const source = document.getElementById('overview-' + control.dataset.preview);
        if (source.dataset.title) {
            control.setAttribute('aria-label', source.getAttribute('aria-label'));
        } else {
            control.setAttribute('aria-describedby', source.id);
        }
        control.addEventListener('mouseenter', () => preview(control));
        control.addEventListener('mouseleave', () => preview(pinned));
        control.addEventListener('focus', () => preview(control));
        control.addEventListener('blur', () => pin(null));
        if (control.matches('button')) {
            control.setAttribute('aria-pressed', 'false');
            control.addEventListener('click', () => pin(pinned === control ? null : control));
        }
    });

    figure.addEventListener('keydown', event => {
        if (event.key === 'Escape') pin(null);
    });
    document.addEventListener('click', event => {
        if (pinned && event.target !== pinned) pin(null);
    });
})();
