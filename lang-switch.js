/* Remembers the language a visitor picks in <nav class="lang-switch">.
   The entry pages (index.html, download.html) read this choice before their language detection,
   so a picked language always wins over the browser's language. See README.md, "Languages". */
(function () {
    var KEY = 'howtosay-lang';
    var links = document.querySelectorAll('.lang-switch a[data-lang]');
    for (var i = 0; i < links.length; i++) {
        links[i].addEventListener('click', function () {
            try { localStorage.setItem(KEY, this.getAttribute('data-lang')); } catch (e) {}
        });
    }
})();
