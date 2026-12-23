/* Language menu (<details class="lang-switch">) helpers. The menu works without this file.
   1. Remembers the language a visitor picks. The entry pages (index.html, download.html) read this
      choice before their language detection, so a picked language always wins over the browser's
      language. See README.md, "Languages".
   2. Closes the open menu on a click outside it or on Escape. */
(function () {
    var KEY = 'howtosay-lang';
    var links = document.querySelectorAll('.lang-switch a[data-lang]');
    for (var i = 0; i < links.length; i++) {
        links[i].addEventListener('click', function () {
            try { localStorage.setItem(KEY, this.getAttribute('data-lang')); } catch (e) {}
        });
    }
    var menu = document.querySelector('details.lang-switch');
    if (!menu) return;
    document.addEventListener('click', function (e) {
        if (menu.open && !menu.contains(e.target)) menu.open = false;
    });
    document.addEventListener('keydown', function (e) {
        if (menu.open && (e.key === 'Escape' || e.key === 'Esc')) {
            menu.open = false;
            menu.querySelector('summary').focus();
        }
    });
})();
