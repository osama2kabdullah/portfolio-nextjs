const fs = require('fs');
const path = require('path');

function walk(dir) {
  fs.readdirSync(dir).forEach(f => {
    let p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.jsx') || p.endsWith('.js') || p.endsWith('.css')) {
      let c = fs.readFileSync(p, 'utf8');
      // replace rounded-[something] with rounded-none
      let nc = c.replace(/rounded-(sm|md|lg|xl|2xl|3xl|full|none)/g, 'rounded-none');
      // also replace just 'rounded ' with 'rounded-none '
      nc = nc.replace(/\brounded\b(?!\-)/g, 'rounded-none');
      
      if (c !== nc) {
        fs.writeFileSync(p, nc);
        console.log('Updated: ' + p);
      }
    }
  });
}
walk('c:\\work\\next-portfolio\\src');
