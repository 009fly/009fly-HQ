(() => {
  const query = new URLSearchParams(location.search);
  if (window.self === window.top || query.get('embed') !== 'flyos') return;

  const internal = new Set(["/work/","/boston-web-design/","/creative-direction/","/branding-and-design/","/marketing-and-campaigns/"]);
  for (const link of document.querySelectorAll('a[href]')) {
    const url = new URL(link.href);
    const local = url.origin === location.origin;
    if (local && url.pathname === '/' && !url.hash) {
      url.pathname = '/work/';
      link.setAttribute('aria-label', 'All case studies');
    }
    if (local && internal.has(url.pathname)) {
      url.searchParams.set('embed', 'flyos');
      link.href = url.href;
      continue;
    }
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
  }
})();
