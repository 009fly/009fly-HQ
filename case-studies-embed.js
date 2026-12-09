(() => {
  const query = new URLSearchParams(location.search);
  if (window.self === window.top || query.get('embed') !== 'flyos') return;

  document.documentElement.classList.add('flyos-case-embed');
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = '/case-studies-flyos.css?v=footer-cleanup';
  document.head.append(stylesheet);

  const flyos = 'https://flyos.009fly.com';
  const colors = ['accent', 'ink', 'muted', 'panel', 'panel2', 'line', 'contrast'];
  window.addEventListener('message', event => {
    if (event.source !== window.parent || event.origin !== flyos || event.data?.type !== 'flyos:case-studies-theme') return;
    const root = document.documentElement;
    const values = event.data.colors;
    for (const name of colors) {
      const value = values?.[name];
      if (typeof value === 'string' && value.length <= 80 && CSS.supports('color', value)) root.style.setProperty('--case-' + name, value);
    }
    root.style.setProperty('--case-scheme', event.data.scheme === 'light' ? 'light' : 'dark');
  });
  window.parent.postMessage({type:'flyos:case-studies-ready'}, flyos);

  for (const section of document.querySelectorAll('main > :is(.closeout, .end), body > footer.footer')) section.remove();

  if (location.pathname === '/work/') {
    document.querySelector('header.bar')?.remove();

    const brandingDescription = document.querySelector('.category[href="/branding-and-design/"] p');
    if (brandingDescription) brandingDescription.textContent = 'Brand identity for print, digital, and motion.';
  }

  const internal = new Set(["/work/","/boston-web-design/","/creative-direction/","/branding-and-design/","/marketing-and-campaigns/"]);
  for (const link of document.querySelectorAll('a[href]')) {
    const url = new URL(link.href);
    const local = url.origin === location.origin;
    const headquartersAction = local && url.pathname === '/' && ['#services', '#contact'].includes(url.hash);
    if (headquartersAction || (url.origin === flyos && url.pathname === '/')) {
      link.remove();
      continue;
    }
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
