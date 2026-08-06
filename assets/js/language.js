(() => {
  const key = 'moongrt-language-v3';
  const apply = language => {
    document.documentElement.dataset.language = language;
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    localStorage.setItem(key, language);
    document.querySelectorAll('[data-language]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    });
  };

  apply(localStorage.getItem(key) || 'en');
  document.querySelectorAll('[data-language]').forEach(button => {
    button.addEventListener('click', () => apply(button.dataset.language));
  });
})();
