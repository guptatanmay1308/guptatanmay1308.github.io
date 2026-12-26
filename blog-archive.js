(() => {
  const archive = document.querySelector('#blogs');
  const controls = archive.querySelector('.blog-controls');
  const search = controls.querySelector('#blog-search');
  const topic = controls.querySelector('#blog-topic');
  const brand = controls.querySelector('#blog-brand');
  const count = archive.querySelector('#blog-count');
  const empty = archive.querySelector('#blog-empty');
  const groups = [...archive.querySelectorAll('.blog-group')];

  function filterBlogs() {
    const query = search.value.trim().toLocaleLowerCase();
    let total = 0;
    for (const group of groups) {
      let visible = 0;
      for (const entry of group.querySelectorAll('.blog-entry')) {
        const matchesTopic = !topic.value || topic.value === group.dataset.topic;
        const matchesBrand = !brand.value || brand.value === entry.dataset.brand;
        const matchesTitle = entry.dataset.title.toLocaleLowerCase().includes(query);
        entry.hidden = !(matchesTopic && matchesBrand && matchesTitle);
        if (!entry.hidden) visible++;
      }
      group.hidden = visible === 0;
      total += visible;
    }
    count.textContent = total === 1 ? '1 article' : `${total} articles`;
    empty.hidden = total > 0;
  }

  function openLinkedArticle() {
    const entry = document.getElementById(window.location.hash.slice(1));
    if (!entry?.classList.contains('blog-entry')) return;
    if (entry.hidden) {
      controls.reset();
      filterBlogs();
    }
    entry.open = true;
    entry.scrollIntoView({ block: 'start' });
  }

  controls.addEventListener('submit', event => event.preventDefault());
  search.addEventListener('input', filterBlogs);
  topic.addEventListener('change', filterBlogs);
  brand.addEventListener('change', filterBlogs);
  window.addEventListener('hashchange', openLinkedArticle);
  archive.addEventListener('articles-added', () => {
    filterBlogs();
    openLinkedArticle();
  });
  controls.hidden = false;
  filterBlogs();
  openLinkedArticle();
})();
