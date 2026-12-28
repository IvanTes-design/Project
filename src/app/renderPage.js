export function renderPage(pageContent) {
  const routeOutlet = document.querySelector('#route-outlet');

  if (!routeOutlet) {
    throw new Error('Елемент #route-outlet не знайдено');
  }

  routeOutlet.innerHTML = pageContent;
}
