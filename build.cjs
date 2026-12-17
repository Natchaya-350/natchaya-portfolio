const fs = require('fs');
const path = require('path');
const root = __dirname;
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, content) => fs.writeFileSync(path.join(root, file), content, 'utf8');
const components = ['header', 'hero', 'projects', 'skills', 'education', 'contact', 'footer'];
const styles = ['tokens', 'base', 'header', 'hero', 'projects', 'skills', 'education', 'contact', 'responsive-motion', 'responsive-tablet', 'responsive-mobile', 'responsive-small'];
const scripts = ['language', 'header', 'navigation'];
let html = read('src/index.html');
for (const name of components) {
  const marker = `{{${name}}}`;
  if (!html.includes(marker)) throw new Error(`Missing component placeholder: ${name}`);
  html = html.replace(marker, read(`src/components/${name}.html`).trimEnd());
}
if (/\{\{[^}]+\}\}/.test(html)) throw new Error('Unrecognized component placeholder');
write('dist/index.html', html);
write('dist/styles.css', styles.map(name => read(`src/styles/${name}.css`).trimEnd()).join('\n') + '\n');
write('dist/app.js', scripts.map(name => read(`src/scripts/${name}.js`).trimEnd()).join('\n\n') + '\n');
write('dist/language.js', read('src/scripts/language.js'));
console.log('Built portfolio in dist/');
