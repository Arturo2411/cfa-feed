// Convierte el texto de la app en inglés que se puede leer en voz alta: siglas, fórmulas y símbolos.
// Lo usan el botón "Escuchar" y el programa que genera los audios (herramientas/audios.py).
const SAY = (() => {
  // Siglas que se dicen como palabra. El resto se deletrea
  const W = { WACC: "wack", EBITDA: "ee-bit-dah", EBIT: "ee-bit", CAPM: "cap-em", LIFO: "lie-foe", FIFO: "fie-foe", GAAP: "gap", REIT: "reet", REITs: "reets", PAC: "pack", NOPAT: "no-pat", GICS: "gicks", PESTLE: "pestle", SPAC: "spack", PIPE: "pipe", FOMO: "foe-moe", COGS: "cogs", CORE: "core", TIPS: "tips", MOIC: "moyk", Rm: "R M", Rf: "R F", ALL: "all", LTCM: "L T C M", CEOs: "C E Os", ETFs: "E T Fs", IPOs: "I P Os", IRRs: "I R Rs", ADRs: "A D Rs", FVOCI: "F V O C I", LLTTU: "L L T T U", NOT: "not", AND: "and" };
  const G = { "β": "beta", "σ": "sigma", "ρ": "rho", "α": "alpha", "π": "pi", "μ": "mu", "λ": "lambda", "Σ": "the sum of", "Δ": "change in", "√": "the square root of", "≈": "is approximately", "≥": "is at least", "≤": "is at most", "×": "times", "÷": "divided by", "→": ", then", "½": "one half", "⅔": "two thirds", "⅓": "one third", "²": "squared", "³": "cubed", "ᵀ": "to the power of T", "ᵗ": "to the power of t", "ⁿ": "to the power of n", "⁻": "minus", "⁺": "plus", "₋": "minus", "₊": "plus", "↑": "the increase in", "·": "times", "∞": "infinity", "±": "plus or minus" };
  const SUB = { "₀": "zero", "₁": "one", "₂": "two", "₃": "three", "₄": "four", "ₜ": "t", "ₚ": "p", "ₘ": "m", "ₑ": "e", "ᵢ": "i", "ₐ": "a", "ₙ": "n" };
  const ST = { I: "one", II: "two", III: "three", IV: "four", V: "five", VI: "six", VII: "seven" };
  return s => {
    s = String(s).replace(/\bE\(R(<sub>m<\/sub>)?\)/g, "expected R$1").replace(/\bP\(([^)]*)\)/g, " the probability of $1 ").replace(/(β|c) ?([\[(])(?=[1\w])/g, "$1 × $2").replace(/\)\(/g, ") × (").replace(/\)²/g, "), all squared").replace(/\)<sup>/g, "), all<sup>").replace(/<sup>(.*?)<\/sup>/g, " to the power of $1 ").replace(/<sub>(.*?)<\/sub>/g, " $1 ").replace(/<br>/g, ". ").replace(/<[^>]+>/g, "")
      .replace(/&gt;/g, " is greater than ").replace(/&lt;/g, " is less than ").replace(/&amp;/g, " and ").replace(/&nbsp;/g, " ").replace(/\bS&P\b/g, "S and P").replace(/&/g, " and ").replace(/\|/g, ". ").replace(/ > /g, " is greater than ").replace(/ < /g, " is less than ");
    s = s.replace(/Ŷ/g, "Y hat").replace(/(X̄|Ȳ)/g, m => m[0] == "X" ? "X bar" : "Y bar")
      .replace(/BBB−\/Baa3/g, "triple B minus, or B double A 3").replace(/R²/g, "R squared").replace(/M²/g, "M squared")
      .replace(/\b(VII|VI|IV|V|III|II|I)\(([A-E])\)/g, (_, a, b) => ST[a] + " " + b + ",").replace(/\bStandard(s?) (VII|VI|IV|V|III|II|I)\b/g, (_, p, a) => "Standard" + p + " " + ST[a]).replace(/\bVI and VII\b/g, "six and seven").replace(/\bLevel (III|II|I)\b/g, (_, a) => "Level " + ST[a]).replace(/\bType (II|I)\b/g, (_, a) => "Type " + ST[a])
      .replace(/\be\.g\./g, "for example,").replace(/\bvs\./g, "versus").replace(/\bp\/b\b/g, "price per base")
      .replace(/(\d+)y(\d+)y/g, "$1-year, $2-year").replace(/(\d+)m(\d+)m/g, "$1 month, $2 month")
      .replace(/USD ([\d.,]*\d)( million| billion)?/g, "$1$2 US dollars").replace(/EUR ([\d.,]*\d)( million| billion)?/g, "$1$2 euros").replace(/\$(\d[\d.,]*\d|\d)( million| billion)?/g, "$1$2 dollars").replace(/(^|[^\d.,])1 (US )?dollars/g, "$11 $2dollar")
      .replace(/([\w%)])\) ?[\/÷] ?/g, "$1), all divided by ").replace(/× ?[\[(](?=[^)\]]*[ ])/g, " times the quantity (").replace(/([\/÷]) ?\((?=[^)]*[ ])/g, "$1 the quantity (")
      .replace(/dollars (bond|note)/g, "dollar $1").replace(/([\d.])x\b/g, "$1 times").replace(/\bbps\b/g, "basis points").replace(/\b1 bp\b/g, "one basis point").replace(/%Δ/g, "percentage change in ").replace(/%/g, " percent")
      .replace(/−(\d+(?:\.\d+)?)(?!.{0,2}\d* ?\/)/g, " minus $1").replace(/ [−–] /g, " minus ").replace(/−/g, " minus ").replace(/ \+ /g, " plus ").replace(/(^|[\s>|])\+ ?(?=\d)/g, "$1 plus ").replace(/=/g, " equals ")
      .replace(/\be\^/g, "e to the power of ").replace(/\^/g, " to the power of ")
      .replace(/ \/ /g, " divided by ").replace(/\b(P|EV)\/(E|B|S|EBITDA)\b/g, (_, a, b) => a + " to " + b).replace(/\bCDO\/CLO\b/g, "CDO, or CLO").replace(/\bPEN\/USD/g, "soles per dollar").replace(/([A-Z]{3})\/([A-Z]{3})/g, "$1 per $2").replace(/\bDebt\/GDP/g, "Debt to GDP")
      .replace(/long\/short/g, "long-short").replace(/(\d)\/(\d+) net/g, "$1, $2, net").replace(/(\d)\/(\d)/g, "$1 over $2").replace(/([a-z])\/([a-zE])/gi, "$1 to $2").replace(/\//g, " over ")
      .replace(/[₀-₄ₜₚₘₑᵢₐₙ]/g, m => " " + SUB[m] + " ").replace(/[βσραπμλΣΔ√≈≥≤×÷→½⅔⅓²³ᵀᵗⁿ⁻⁺₋₊↑·∞±]/g, m => " " + G[m] + " ").replace(/\+/g, " plus ").replace(/ *–(?=\w)/g, "–");
    // Paréntesis: en fórmulas se omiten; en el texto son una pausa
    s = s.replace(/\(([^()]*)\)/g, (m, a) => /equals|plus|minus|times|divided|\d/.test(a) || a.length < 3 ? ` ${a} ` : `, ${a}, `).replace(/[()\[\]]/g, " ").replace(/[“”«»"]/g, "").replace(/…/g, ",").replace(/–/g, "-");
    s = s.replace(/\b[A-Z][A-Za-z]*s?\b/g, m => W[m] || (/^[A-Z]{2,5}$/.test(m) ? [...m].join(" ") : /^[A-Z]{2,5}s$/.test(m) ? [...m.slice(0, -1)].join(" ") + "s" : m));
    return s.replace(/\s+/g, " ").replace(/ ([,.;:?!])/g, "$1").replace(/([,;:]) ?,/g, "$1").replace(/,([.;:?!])/g, "$1").replace(/^[,\s]+/, "").trim();
  };
})();
// Lista de reproducción: por unidad, primero el resumen y luego sus conceptos, de más a menos importantes.
// Cada pista es {id, m, t: título [en, es], p: [[inglés, español], ...]}
const PISTAS = mods => mods.flatMap(m => {
  const e = EN.uni[m.id], a = e[0].split("|"), b = m.d[0].split("|");
  return [{ id: m.id, m, t: m.name, p: [...a.map((x, i) => [x, b[i]]), ["<b>Worked example.</b> " + e[1], "<b>Ejemplo resuelto.</b> " + m.d[1]], ["<b>The typical trap.</b> " + e[2], "<b>La trampa típica.</b> " + m.d[2]]] },
    ...[...(m.con || [])].sort((x, y) => CON[y].w - CON[x].w).map(k => ({ id: k, m, t: CON[k].h, p: CON[k].the.map((x, i) => [x, CON[k].th[i]]) }))];
});
