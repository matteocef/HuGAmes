/* Controlla parole.js: node filo/controlla.js */
const P = require('./parole.js'), seen = {}; let bad = 0, n = 0;
const no = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const err = m => { bad++; console.log('ERRORE', m) };
for (const lv in P) for (const r of P[lv].trim().split('\n')) {
  n++;
  const [a, ...c] = r.split('|').map(x => x.trim());
  if (!/^[A-Z]{2,12}$/.test(a)) err(a + ': soluzione non valida');
  if (seen[a]) err(a + ': ripetuta'); seen[a] = 1;
  if (c.length !== 5) err(a + ': indizi ' + c.length);
  const w = new Set;
  for (const x of c) {
    const [k, l] = x.split(' > ');
    if (!l) { err(a + ': manca il legame in ' + x); continue }
    if (w.has(k)) err(a + ': indizio doppio ' + k); w.add(k);
    if (!no(l).includes(no(k))) err(a + ': il legame non contiene ' + k);
    if (!no(l).includes(no(a).slice(0, -1))) err(a + ': il legame non contiene la soluzione: ' + l);
    if (a.length > 2 && no(k).includes(no(a))) err(a + ': indizio che svela ' + k);
    if (k.length > 13) err(a + ': indizio troppo lungo ' + k);
  }
}
console.log(n + ' partite, ' + bad + ' errori'); process.exit(bad ? 1 : 0);
