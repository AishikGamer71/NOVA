const fs = require('fs');
let file = fs.readFileSync('src/components/dashboard/particle-network.tsx', 'utf8');

file = file.replace(
  "const ro = new ResizeObserver(resize); if (parent) ro.observe(parent); window.addEventListener('resize', resize)",
  "const canvasParent = canvasRef.current?.parentElement; const ro = new ResizeObserver(resize); if (canvasParent) ro.observe(canvasParent); window.addEventListener('resize', resize)"
);
file = file.replace(
  "if (parent) ro.disconnect(); window.removeEventListener('resize', resize)",
  "ro.disconnect(); window.removeEventListener('resize', resize)"
);

fs.writeFileSync('src/components/dashboard/particle-network.tsx', file);
