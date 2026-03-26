# ESTANTEK — Sitio Web

## 📁 Estructura del proyecto

```
estantek/
├── index.html              ← La página principal
├── css/
│   └── main.css            ← Todos los estilos
├── js/
│   └── main.js             ← Quiz, menú móvil, animaciones
├── images/                 ← PON TUS FOTOS AQUÍ
│   ├── hero-bodega.jpg         (foto principal del hero — bodega grande)
│   ├── nosotros.jpg            (foto del equipo o de la bodega)
│   ├── sistema-semipesado.jpg  (foto del sistema 500kg)
│   ├── sistema-pesado-1t.jpg   (foto sistema 1 ton)
│   ├── sistema-pesado-2t.jpg   (foto sistema 2 ton)
│   ├── proyecto-indufaros.jpg  (foto proyecto Indufaros — la más grande)
│   ├── proyecto-edward.jpg
│   ├── proyecto-tienda.jpg
│   ├── proyecto-industrial.jpg
│   ├── proyecto-logistica.jpg
│   ├── proceso-visita.jpg
│   ├── proceso-cotizacion.jpg
│   ├── proceso-instalacion.jpg
│   ├── proceso-entrega.jpg
│   └── footer-bg.jpg           (foto de fondo del footer)
└── docs/
    └── portafolio-estantek.pdf ← PON EL PDF DEL PORTAFOLIO AQUÍ
```

## ✅ Cómo usar

1. **Abrir la web localmente:** abre `index.html` directamente en Chrome o Firefox.
2. **Agregar fotos:** copia tus fotos en la carpeta `images/` con los nombres exactos de arriba. Si la foto no existe, la web muestra automáticamente una foto de respaldo de internet.
3. **Agregar el portafolio PDF:** copia el archivo en `docs/` con el nombre `portafolio-estantek.pdf`.
4. **Cambiar el número de WhatsApp:** abre `js/main.js` y cambia `573000000000` por el número real (código país 57 + número sin el 0 inicial).

## 🚀 Subir a Netlify (deploy)

1. Ve a [netlify.com](https://netlify.com) y crea una cuenta gratis.
2. Arrastra toda la carpeta `estantek/` al área de deploy de Netlify.
3. Netlify te da un link automáticamente (ej: `estantek-abc123.netlify.app`).
4. En la configuración de Netlify, conecta tu dominio `estantek.co`.

## ⚙️ Cambios rápidos en el código

| Qué cambiar | Dónde está |
|---|---|
| Número WhatsApp | `js/main.js` — constante `WHATSAPP_NUMBER` |
| Link Google Maps showroom | `index.html` — buscar `maps.app.goo.gl` (ya puesto: `https://maps.app.goo.gl/AofycNbTAtNSsZww7`) |
| Colores | `css/main.css` — variables `:root` |
| Textos de la web | `index.html` directamente |
| Estadísticas del hero | `index.html` — sección `.hero-stats` |

> **Nota sobre medidas a medida:** La web ya incluye una nota en la sección de Productos que dice que todos los sistemas se fabrican según las medidas del proyecto del cliente. No olvidar actualizar las especificaciones de cada producto cuando se tengan las medidas reales de catálogo.
