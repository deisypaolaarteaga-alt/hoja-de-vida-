# Hoja de vida — Deisy Paola Arteaga Díaz

Proyecto en React, listo para abrir en Antigravity / Claude Code y desplegar en Vercel o Netlify.

## Cómo correrlo localmente

```
npm install
npm start
```

Abre en `http://localhost:3000`.

## Pendientes antes de publicar

1. **Foto de perfil**: reemplazar el placeholder en `src/components/Rail.js`.
   - Guarda tu foto en `src/assets/foto.jpg` (relación de aspecto 3:4, ideal mínimo 600x800px).
   - En `Rail.js`, cambia el bloque `<div className="photo-placeholder">...</div>` por:
     ```jsx
     <img src={require('../assets/foto.jpg')} alt="Deisy Paola Arteaga Díaz" className="photo-img" />
     ```
   - Agrega esta clase en `Rail.css`:
     ```css
     .photo-img {
       width: 100%;
       height: 100%;
       object-fit: cover;
       display: block;
     }
     ```

2. **Enlaces de proyectos**: en `src/components/Projects.js`, reemplazar `enlace: '#'` por las URLs reales de SIPO y de Gestión de Asistencias.

3. **GitHub**: en `src/components/Rail.js`, reemplazar el `href="#"` del link de GitHub por tu URL real, y actualizar el texto visible `github.com/deisy-paola`.

## Desplegar

**Vercel**: importa el repo en vercel.com, framework preset "Create React App" (detectado automático), sin configuración adicional.

**Netlify**: build command `npm run build`, publish directory `build`.
