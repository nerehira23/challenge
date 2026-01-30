# Framework de Automatización - Playwright + TypeScript + BDD (Gherkin)

Este proyecto automatiza un flujo en el siguiente sitio:
https://www.saucedemo.com/

## Flujo automatizado

1. Navegar a la web (SauceDemo)
2. Realizar login con:
   - username: `standard_user`
   - password: `secret_sauce`
3. Validar que el login fue exitoso (página de productos visible)
4. Agregar un producto al carrito
5. Validar que el carrito muestra 1 ítem
6. Cerrar sesión (logout)

## Tecnologías

- Playwright
- TypeScript
- playwright-bdd (para usar `.feature` en Gherkin y generar specs con `bddgen`)
- dotenv (variables de entorno)

---

# Requisitos

- Node.js (recomendado: 18+)
- npm

> Nota: Si es la primera vez que ejecutas Playwright, necesitarás instalar los navegadores.

---

# Instalación

1. Clonar / descargar el repositorio
2. Instalar dependencias:

```bash
npm install
```

3. Instalar navegadores de Playwright:

```bash
npx playwright install
```

---

# Configuración de variables de entorno

Este proyecto usa un archivo `.env` en la raíz.

Ejemplo:

```env
URL="https://www.saucedemo.com/"
USER="standard_user"
PASSWORD="secret_sauce"
```

---

# Ejecución de pruebas

## Ejecutar todas las pruebas

```bash
npm run test
```

## Ejecutar por tag

Puedes ejecutar por tag usando `--grep`.

Ejemplos:

```bash
npm run test -- --grep @addProduct
```

```bash
npm run test -- --grep @regression
```

# Reporte HTML

Luego de correr pruebas:

```bash
npx playwright show-report
```

---

# Estructura del proyecto

- `features/`
  - Contiene los archivos `.feature` en Gherkin.
- `steps/`
  - Contiene los step definitions (Given/When/Then) organizados por funcionalidad.
- `pageObjects/`
  - Implementación del Page Object Model (POM).
- `fixtures/`
  - Fixtures de Playwright para inyectar Page Objects en steps.
- `utils/`
  - Helpers reutilizables (Assertions, Utils, EnvConfig, etc.)

---

# Posibles mejoras

- Implementar screenshots y/o video automáticamente en fallos.
- Integración con CI (GitHub Actions / GitLab CI).
- Reportería avanzada (Allure).
