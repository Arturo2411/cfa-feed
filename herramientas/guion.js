// Escribe el guion de los audios: node herramientas/guion.js guion.json
const fs = require("fs"), vm = require("vm"), R = __dirname + "/../";
const F = ["quant", "temas-1", "temas-2", "extra", "teoria", "variantes", "banco-1", "banco-2", "banco-3", "banco-4", "banco-5", "ingles", "voz"];
const c = {}; vm.createContext(c);
vm.runInContext(F.map(f => fs.readFileSync(R + f + ".js", "utf8")).join("\n;") + ";this.X={QUANT,TEMAS1,TEMAS2,SAY,PISTAS}", c);
const X = c.X, M = [...X.QUANT, ...X.TEMAS1.flatMap(t => t.mods), ...X.TEMAS2.flatMap(t => t.mods)];
fs.writeFileSync(process.argv[2], JSON.stringify(X.PISTAS(M).map(p => ({ id: p.id, u: p.m.id, s: [p.t[0] + ".", ...p.p.map(x => x[0])].map(X.SAY) }))));
