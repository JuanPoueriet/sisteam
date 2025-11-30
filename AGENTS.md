# 🏛️ VIRTEEX MONOREPO - AI ARCHITECTURE CONSTITUTION

Este documento define la **Verdad Única** para la arquitectura de software de Virteex.
Cualquier agente de IA (Jules, Gemini, Copilot) que realice refactorizaciones DEBE adherirse estrictamente a estas reglas.

## 1. Visión Arquitectónica: "Libs First"
El código de negocio NUNCA debe residir en `apps/`.
* **`apps/`**: Son solo contenedores (shells) de entrada y configuración.
* **`libs/`**: Contienen el 100% de la lógica, UI y datos.

### 1.1 Estructura de Directorios Canónica
El patrón obligatorio para nuevas librerías es:
`libs/[dominio]/[scope]/[tipo]`

#### Definiciones:
1.  **[dominio]**: Área de negocio (ej: `accounting`, `sales`, `inventory`, `shared`).
2.  **[scope]**:
    * `api`: Exclusivo Backend (NestJS).
    * `client`: Exclusivo Frontend (Angular/Mobile).
    * `shared`: Código agnóstico (Interfaces, DTOs, Enums).
3.  **[tipo]**: Clasificación técnica (ver tabla).

| Tipo | Descripción | Dependencias Permitidas |
| :--- | :--- | :--- |
| **domain** | Entidades, Modelos, Interfaces, DTOs. Pura definición. | `util`, `shared/domain` |
| **data-access** | Servicios HTTP, State Management, TypeORM Repositories. | `domain`, `util` |
| **ui** | Componentes "tontos" (Presentational), Pipes, Directivas. | `domain` |
| **feature** | Casos de uso (Páginas, Smart Components, Controllers). | `data-access`, `ui`, `domain` |
| **util** | Helpers, validadores, configuraciones puras. | Ninguna |

---

## 2. Reglas de Codificación (Strict Mode)

### 2.1 Imports y Path Aliases
* ✅ **OBLIGATORIO:** Usar alias de TypeScript definidos en `tsconfig.base.json`.
    * Ej: `import { Invoice } from '@virteex/accounting/shared/domain';`
* ❌ **PROHIBIDO:** Rutas relativas que salgan de la librería actual.
    * Ej: `import { User } from '../../../../users/src/...';`

### 2.2 Backend (NestJS)
* Cada librería `feature` debe exportar un `Module` (ej: `AccountingFeatureModule`).
* Las Entidades (TypeORM) van en `libs/[dominio]/api/domain`.
* Los Controladores y Servicios de negocio van en `libs/[dominio]/api/feature` (o `data-access` si son compartidos).

### 2.3 Frontend (Angular)
* **Standalone Components:** Todos los componentes deben ser `standalone: true`.
* **Separación:** `libs/.../ui` no puede inyectar servicios que hagan llamadas HTTP. Solo reciben `@Input()` y emiten `@Output()`.
* **Rutas:** Las rutas se definen en la librería `feature` y se cargan via `loadChildren` en la app principal.

---

## 3. Protocolo de Migración (Standard Operating Procedure)

Al recibir la orden de migrar un módulo legacy (ej: de `apps/backend/...` a `libs/...`):

1.  **Crear Librerías:** Generar la estructura de carpetas en `libs/` usando generadores Nx.
2.  **Mover Domain:** Mover interfaces y DTOs primero (Shared -> Backend -> Frontend).
3.  **Mover Lógica:** Mover Servicios y Repositorios (`data-access`).
4.  **Mover Features:** Mover Controladores y Páginas (`feature`).
5.  **Refactorizar Imports:** Actualizar TODAS las referencias para usar `@virteex/...`.
6.  **Limpieza:** Borrar archivos originales en `apps/`.
7.  **Verificación:** Ejecutar `nx build` y asegurar que no hay referencias circulares.