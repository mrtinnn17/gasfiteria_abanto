// Genera las versiones web de las imágenes en assets/img. Uso: npm run imagenes
const path = require('path');
const fs = require('fs');
const sharp = require('sharp');

const raiz = path.join(__dirname, '..');
const salida = path.join(raiz, 'assets', 'img');

const fotos = [
  { origen: 'gasfiter-real.jpg', nombre: 'gasfiter-real', anchos: [480, 768, 960], calidad: 74 },
  { origen: 'Gasfiter-Abanto.jpg', nombre: 'gasfiter-abanto', anchos: [900, 1350], calidad: 74 },
  { origen: 'mapa-cobertura-gasfiter-santiago-rm.jpg', nombre: 'mapa-cobertura-gasfiter-santiago-rm', anchos: [736], calidad: 80 },
  { origen: 'src/logo-original.png', nombre: 'logo-sm-gasfiteria', anchos: [360], calidad: 92 },
];

(async () => {
  fs.mkdirSync(salida, { recursive: true });
  for (const foto of fotos) {
    for (const ancho of foto.anchos) {
      const destino = path.join(salida, `${foto.nombre}-${ancho}.webp`);
      const info = await sharp(path.join(raiz, foto.origen))
        .rotate()
        .resize({ width: ancho, withoutEnlargement: true })
        .webp({ quality: foto.calidad })
        .toFile(destino);
      console.log(path.basename(destino), `${info.width}x${info.height}`, `${(info.size / 1024).toFixed(1)} KB`);
    }
  }
  // Ícono de pestaña: el mismo logo completo, centrado en un cuadrado.
  const icono = await sharp(path.join(raiz, 'src', 'logo-original.png'))
    .resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png({ compressionLevel: 9 })
    .toFile(path.join(salida, 'favicon-192.png'));
  console.log('favicon-192.png', `${(icono.size / 1024).toFixed(1)} KB`);
})();
