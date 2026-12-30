// Joins what is left of the skin into one stylesheet. The design itself is in Twenty's source now (see front.sh).
import fs from 'node:fs';
fs.writeFileSync('skin/out/skin.css', ['acred', 'type', 'layout', 'parts'].map((n) => fs.readFileSync(`skin/${n}.css`, 'utf8')).join('\n'));
