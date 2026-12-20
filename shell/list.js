import { Card } from './codec.js';

const links = [...document.querySelectorAll('.grid a')].map((a) => [a, a.getAttribute('href')]);
function watasu() {
  const raw = Card.fromHash(location.hash) ? Card.rawFromHash(location.hash) : '';
  for (const [a, u] of links) a.href = u + (raw ? '#c=' + raw : '');
  document.getElementById('kotoba').hidden = !raw;
}
watasu();
addEventListener('hashchange', watasu);
