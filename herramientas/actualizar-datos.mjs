/* Después de cambiar data/*.json o los .md:  node herramientas/actualizar-datos.mjs
   1. Calcula en data/rutina.json los pesos que se pueden armar con tu equipo.
   2. Revisa que la rutina no tenga errores.
   3. Regenera js/datos.js, la copia que usa la web al abrirla con doble clic.
   Con una ruta al final trabaja sobre esa copia; así la usa cloudflare/preparar.mjs. */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const raiz = process.argv[2] ? pathToFileURL(join(process.argv[2], '/')) : new URL('../', import.meta.url);
const leer = r => readFileSync(new URL(r, raiz), 'utf8').replace(/^\uFEFF/, '');
const LB = 0.45359237, DISCOS_POR_LADO = 3;
const redondo = n => Math.round(n * 10) / 10, suma = l => l.reduce((t, x) => t + x, 0);

/* JSON con cada ejercicio en un renglón, para que se pueda leer y editar. */
const texto = v => JSON.stringify(v, null, 2).replace(/[[{][^[\]{}]*[\]}]/g, m => { const r = m.replace(/\s*\n\s*/g, ' '); return r.length <= 220 ? r : m; }) + '\n';

/* Lo que puede llevar un lado de la barra, de mayor a menor. Cada disco de un lado tiene su par en el otro. */
function combinaciones(discos) {
  let r = [[]];
  discos.forEach(({ lb, pares }) => { r = r.flatMap(c => Array.from({ length: pares + 1 }, (_, n) => c.concat(Array(pares - n).fill(lb)))); });
  return r.filter(c => c.length && c.length <= DISCOS_POR_LADO);
}
/* De las formas de llegar a un mismo peso queda la que usa menos discos. */
function mejores(l, discosDe) {
  const m = new Map();
  l.forEach(x => { const lb = suma(discosDe(x)[0]), n = suma(discosDe(x).map(d => d.length)); if (!m.has(lb) || n < m.get(lb).n) m.set(lb, { x, n }); });
  return [...m].sort((a, b) => a[0] - b[0]).map(([lb, { x }]) => [lb, x]);
}
function calcular(equipo) {
  if (equipo.mancuernasKg) {
    const l = [...new Set(equipo.mancuernasKg)].sort((a, b) => a - b).map(kg => ({ kg }));
    return { escalonesDosMancuernas: l, escalonesUnaMancuerna: l };
  }
  const discos = equipo.discosLb.map(d => ({ lb: d.lb, pares: Math.floor(d.cantidad / 2) })).sort((a, b) => b.lb - a.lb), una = combinaciones(discos);
  const kg = lb => redondo(lb * 2 * LB + equipo.barraKg), cuantos = (c, lb) => c.filter(x => x === lb).length;
  const dos = una.flatMap(a => una.filter(b => suma(a) === suma(b) && discos.every(d => cuantos(a, d.lb) + cuantos(b, d.lb) <= d.pares)).map(b => [a, b]))
    .sort(([a, b], [c, d]) => (String(a) !== String(b)) - (String(c) !== String(d)));
  return {
    escalonesDosMancuernas: mejores(dos, x => x).map(([lb, [a, b]]) => ({ lbPorLado: lb, kg: kg(lb), mancuerna1: a, mancuerna2: b })),
    escalonesUnaMancuerna: mejores(una, x => [x]).map(([lb, a]) => ({ lbPorLado: lb, kg: kg(lb), discos: a }))
  };
}

const rutina = JSON.parse(leer('data/rutina.json')), ejercicios = JSON.parse(leer('data/ejercicios.json')), pr = rutina.programa, errores = [];
const plan = d => d.superseries.flatMap(s => s.ejercicios).concat(d.cierre), porId = new Map(ejercicios.ejercicios.map(e => [e.id, e]));

if (!pr.equipo || !(pr.equipo.discosLb || pr.equipo.mancuernasKg)) errores.push('programa.equipo necesita «discosLb» o «mancuernasKg».');
else if (pr.equipo.discosLb && !(pr.equipo.barraKg >= 0)) errores.push('programa.equipo.barraKg: poné cuánto pesa la barra vacía, en kg.');
pr.ordenSemanal.forEach(id => { if (!rutina.dias.some(d => d.id === id)) errores.push('ordenSemanal menciona el día «' + id + '», que no existe.'); });
rutina.dias.forEach(d => { if (!/^.$/u.test(d.id)) errores.push('El día «' + d.id + '» necesita un «id» de una sola letra.'); });
rutina.dias.forEach(d => plan(d).forEach(p => {
  const donde = 'Día ' + d.id + ', «' + p.exerciseId + '»: ', e = porId.get(p.exerciseId);
  if (!e) errores.push(donde + 'no está en data/ejercicios.json.');
  if (!(p.series > 0)) errores.push(donde + 'falta «series».');
  if (!p.tiempoSeg && !(p.repMin > 0 && p.repMax >= p.repMin)) errores.push(donde + 'faltan «repMin» y «repMax», o «tiempoSeg».');
  if (e && /mancuerna/.test(e.equipo) && p.cargaKgMin == null) errores.push(donde + 'falta «cargaKgMin», el peso para empezar (0 si es sin peso).');
  if (e) p.unaMancuerna = /^1/.test(e.equipo);
}));
if (errores.length) { console.error('No se actualizó nada:\n- ' + errores.join('\n- ')); process.exit(1); }

const pasos = calcular(pr.equipo), tope = pr.equipo.maximoPorManoKg || Infinity, mayor = l => Math.max(...l.map(e => e.kg).filter(k => k <= tope));
Object.assign(pr.equipo, pasos);
pr.techoMancuernaKg = mayor(pasos.escalonesDosMancuernas); pr.techoUnaMancuernaKg = mayor(pasos.escalonesUnaMancuerna);
const enUso = new Set(rutina.dias.flatMap(d => plan(d).map(p => p.exerciseId)));
ejercicios.ejercicios.forEach(e => { e.enRutina = enUso.has(e.id); });
if (!Number.isFinite(pr.techoMancuernaKg)) { console.error('No se actualizó nada: con ese equipo no se arma ningún peso para dos mancuernas.'); process.exit(1); }

writeFileSync(new URL('data/rutina.json', raiz), texto(rutina));
writeFileSync(new URL('data/ejercicios.json', raiz), texto(ejercicios));
writeFileSync(new URL('js/datos.js', raiz),
  '/* Generado por herramientas/actualizar-datos.mjs. No editar a mano: cambiá data/*.json o los .md y volvé a generarlo. */\n' +
  'window.DATOS = ' + JSON.stringify({ rutina, ejercicios, progresion: leer('progresion-y-cambios.md'), perfil: leer('perfil-y-reglas.md') }, null, 1) + ';\n');
console.log('Listo: ' + rutina.dias.length + ' días y ' + enUso.size + ' ejercicios en la rutina.');
console.log('Con dos mancuernas podés armar ' + pasos.escalonesDosMancuernas.map(e => e.kg).join(', ') + ' kg en cada una; con una sola, hasta ' + pr.techoUnaMancuernaKg + ' kg.');
