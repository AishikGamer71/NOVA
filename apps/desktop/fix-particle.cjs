const fs = require('fs');
let file = fs.readFileSync('src/components/dashboard/particle-network.tsx', 'utf8');

// Replace W = window.innerWidth with parent width
file = file.replace(/W = window\.innerWidth/g, "const parent = canvas!.parentElement; W = parent ? parent.clientWidth : window.innerWidth;");
file = file.replace(/H = window\.innerHeight/g, "H = parent ? parent.clientHeight : window.innerHeight;");

// Remove canvas!.style.width = W + 'px'
file = file.replace(/canvas!\.style\.width = W \+ 'px'/g, "// canvas!.style.width = '100%'");
file = file.replace(/canvas!\.style\.height = H \+ 'px'/g, "// canvas!.style.height = '100%'");

// Change window resize event to ResizeObserver on parent
file = file.replace(/window\.addEventListener\('resize', resize\)/g, "const ro = new ResizeObserver(resize); if (parent) ro.observe(parent); window.addEventListener('resize', resize)");
file = file.replace(/window\.removeEventListener\('resize', resize\)/g, "if (parent) ro.disconnect(); window.removeEventListener('resize', resize)");


fs.writeFileSync('src/components/dashboard/particle-network.tsx', file);
console.log('Fixed particle network dimensions');
