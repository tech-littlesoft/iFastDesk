(() => {
  const form = document.querySelector('.portal-search-form');
  const query = form.querySelector('input[type="search"]');
  const engines = {
    baidu: ['https://www.baidu.com/s', 'wd'],
    bing: ['https://www.bing.com/search', 'q'],
    google: ['https://www.google.com/search', 'q'],
    sogou: ['https://www.sogou.com/web', 'query'],
    '360': ['https://www.so.com/s', 'q'],
  };

  function updateEngine() {
    const [action, name] = engines[form.elements.engine.value] || engines.baidu;
    form.action = action;
    query.name = name;
  }

  form.addEventListener('change', updateEngine);
  form.addEventListener('submit', updateEngine);
  form.addEventListener('formdata', event => event.formData.delete('engine'));
  window.addEventListener('pageshow', updateEngine);
})();
