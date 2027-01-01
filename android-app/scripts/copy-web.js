// Copies the Save Travels web app from the repo root into www/ for the Android build.
// The web files stay the single source: the Android app runs the same app.js.
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..', '..');
const out = path.resolve(__dirname, '..', 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'icons'), { recursive: true });
for (const f of ['index.html', 'app.js', 'flags.js', 'motifs.js', 'styles.css', 'manifest.webmanifest']) {
  fs.copyFileSync(path.join(root, f), path.join(out, f));
}
for (const f of fs.readdirSync(path.join(root, 'icons'))) fs.copyFileSync(path.join(root, 'icons', f), path.join(out, 'icons', f));
fs.copyFileSync(path.join(__dirname, '..', 'native.js'), path.join(out, 'native.js'));
// The Android app ships its files inside the app, so it needs no service worker.
let app = fs.readFileSync(path.join(out, 'app.js'), 'utf8');
const sw = /^if \('serviceWorker' in navigator\).*$/m;
if (!sw.test(app)) throw new Error('Service worker line not found in app.js');
fs.writeFileSync(path.join(out, 'app.js'), app.replace(sw, '// service worker not used in the Android app'));
let html = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
if (!html.includes('<script src="app.js"></script>')) throw new Error('app.js script tag not found');
html = html.replace('<script src="app.js"></script>', '<script src="app.js"></script>\n<script src="native.js"></script>');
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log('Copied web app into', out);
