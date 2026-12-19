export function create(env) {
  for (const n of env.d.maku) if (env.layers[n]) env.layers[n].style.mixBlendMode = 'multiply';
  return {};
}
