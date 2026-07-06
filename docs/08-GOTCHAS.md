# 08-GOTCHAS.md

## Gotchas y Errores Comunes

### Links de Proyectos

**CRITICO:** Cuando agregues o actualices un proyecto en `Freelance.astro`, verifica que `projectLink` y `githubLink` sean URLs validas y funcionales.

- Los links en `src/components/Freelance.astro` DEBEN coincidir con los links en `scripts/cv-data.cjs` (seccion `projects`)
- Siempre prueba los links antes de hacer commit
- Usa URLs completas (con https://)

### CV Generator

- Los datos en `scripts/cv-data.cjs` alimentan el PDF del CV
- Mantener sincronizado con los datos del sitio
- Verificar que todos los links sean correctos antes de generar el CV

### Imagenes

- Usar rutas absolutas con CDN para imagenes externas (`https://...`)
- Usar rutas relativas (`/pictures/...`) solo para imagenes locales en `public/pictures/`
- Verificar que las imagenes remotas esten accesibles

### Configuraciones sensibles

- No exponer claves API en el codigo
- Usar variables de entorno para secretos
