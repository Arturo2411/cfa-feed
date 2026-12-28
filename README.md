# CFA Feed

App de repaso para el CFA Level I: feed vertical con teoría, preguntas y tarjetas de memoria, reto diario y simulacro. Se instala desde el navegador y funciona sin internet.

- `index.html`: la app
- `quant.js`, `temas-1.js`, `temas-2.js`: contenido de los 10 temas. No cambiar los `id`: el progreso guardado depende de ellos.
- `extra.js`, `teoria.js`, `variantes.js`: teoría a fondo, lecturas, pistas y preguntas con números que cambian.
- `banco-1.js` a `banco-5.js`: preguntas por concepto, con su teoría, módulo oficial e importancia. El formato está explicado al inicio de `banco-1.js`.
- `ingles.js`: la teoría, las pistas y las lecturas en inglés. Si agregas un concepto o unidad, agrega aquí su versión en inglés.
- `voz.js`: convierte el texto en inglés a algo que se puede leer en voz alta (siglas, fórmulas) y arma la lista de audios.
- `glosario.js`: significado de las palabras al tocarlas.
- `audio/`: teoría grabada, un archivo por unidad, y `tiempos.js` con el inicio de cada párrafo. Voz sintética Kokoro (Apache 2.0).
- `herramientas/`: vuelve a generar los audios. Hazlo si cambias la teoría en inglés: `node herramientas/guion.js guion.json` y luego `audios.py`.
- `sw.js`, `manifest.webmanifest`: instalación y uso sin internet

Preguntas originales de práctica. Sin relación con el CFA Institute.
