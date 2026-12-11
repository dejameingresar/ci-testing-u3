# TaskFlow · Testing Automation con GitLab CI

Aplicación web de gestión de tareas usada como caso de prueba para automatizar pruebas con **Playwright** dentro de un pipeline de **GitLab CI**. Curso **SI-784 Calidad y Pruebas de Software**, Actividad Grupal 01-03.

## Qué demuestra

- Pruebas E2E de interfaz: carga, alta, validación, completar, filtrar, eliminar y persistencia.
- Pipeline de GitLab con dos etapas: `test` y `pages`.
- Reporte JUnit generado por Playwright como artefacto del pipeline.
- Despliegue automático del frontend a GitLab Pages al pasar las pruebas en `main`.

No usa GitHub Actions ni Azure DevOps. La plataforma de automatización es GitLab CI.

## Estructura

```
public/index.html        aplicación TaskFlow
tests/app.spec.js        seis pruebas E2E con Playwright
playwright.config.js     servidor local y reporte JUnit
.gitlab-ci.yml           pipeline test + pages
```

## Ejecución local

```bash
npm ci
npx playwright install chromium
npm test
```

## Pipeline

1. **test**: imagen oficial de Playwright, `npm ci`, `npx playwright test`. Si una prueba falla, el pipeline se detiene.
2. **pages**: publica `public/` como sitio estático. Solo corre en `main`.

URL de Pages: `https://testing-automation-u-3-302071.gitlab.io/`
