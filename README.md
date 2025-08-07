# 🚀 NgPagination - Modern Angular 20 Pagination System

[![Angular](https://img.shields.io/badge/Angular-20+-dd0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8+-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4+-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![RxJS](https://img.shields.io/badge/RxJS-7.8+-b7178c?style=for-the-badge&logo=reactivex&logoColor=white)](https://rxjs.dev/)

> 🎯 **Una aplicación moderna de demostración que implementa un sistema de paginación avanzado con Angular 20+, Signals, y las últimas características del framework.**

## ✨ Características Principales

### 🔥 **Tecnologías de Vanguardia**

- **Angular 20+** con las últimas características
- **Signals** para manejo reactivo del estado
- **Standalone Components** - Arquitectura moderna sin NgModules
- **Control Flow** nativo (`@if`, `@for`, `@switch`)
- **Zoneless Change Detection** para máximo rendimiento
- **rxResource** para manejo eficiente de recursos
- **TailwindCSS** para estilos utilitarios modernos

### 🎨 **Sistema de Paginación Completo**

- ✅ **Paginación dinámica** con navegación por páginas
- ✅ **Selector de registros por página** (5, 10, 15, 20, 25, 50, 100)
- ✅ **Información detallada** de registros mostrados
- ✅ **Responsive Design** - Optimizado para todos los dispositivos
- ✅ **Dark Mode** compatible
- ✅ **Accesibilidad completa** (ARIA labels, navegación por teclado)
- ✅ **Persistencia en URL** de parámetros de paginación

### 📱 **Interfaz de Usuario Premium**

- 🎭 **Componentes de estado** (Loading, Empty, Error)
- 🃏 **Cards de preview** elegantes para posts
- 🏗️ **Layout estructurado** con Header, Main, Footer
- 📐 **Grid responsivo** que se adapta a cualquier pantalla
- 🎨 **Hover effects** y transiciones suaves

### ⚡ **Optimizaciones de Rendimiento**

- 🚫 **OnPush Change Detection** en todos los componentes
- 📊 **Signals** para estado reactivo eficiente
- 🔄 **Lazy Loading** de rutas
- 📦 **Standalone Components** para mejor tree-shaking
- 🎯 **Track functions** optimizadas en loops

## 🏗️ Arquitectura del Proyecto

```
src/app/
├── 📁 core/                     # Componentes core reutilizables
│   └── components/
│       ├── pagination/          # 🔢 Sistema de paginación completo
│       ├── per-page-selector/   # 📊 Selector de registros por página
│       ├── post-preview-card/   # 🃏 Card de preview de posts
│       └── resource-status/     # 🎭 Estados de loading/empty/error
├── 📁 data/                     # Datos mock para desarrollo
│   └── db.json                  # 🗄️ Base de datos JSON con 100+ posts
├── 📁 interfaces/               # 🔧 Definiciones de tipos TypeScript
│   ├── pagination-params.ts     # Parámetros de paginación
│   └── posts-response.ts        # Respuesta de la API de posts
├── 📁 layout/                   # 🏗️ Componentes de layout
│   └── components/
│       ├── header/              # 🎯 Header de la aplicación
│       ├── main/                # 📄 Contenido principal
│       └── footer/              # 🦶 Footer de la aplicación
├── 📁 pages/                    # 📄 Páginas de la aplicación
│   └── index/                   # 🏠 Página principal con lista de posts
├── 📁 services/                 # 🔧 Servicios de la aplicación
│   └── post.ts                  # 📝 Servicio de gestión de posts
└── 📁 environments/             # ⚙️ Configuraciones de entorno
```

## 🚀 Guía de Instalación

### 📋 Prerrequisitos

Asegúrate de tener instalado:

- **Node.js** (v18.19.0 o superior) - [Descargar aquí](https://nodejs.org/)
- **npm** (v10.0.0 o superior) - Incluido con Node.js
- **Git** - [Descargar aquí](https://git-scm.com/)

### 🔧 Instalación Paso a Paso

1. **Clona el repositorio**

   ```bash
   git clone https://github.com/jebcdev/NgPagination.git
   cd NgPagination
   ```

2. **Instala las dependencias**

   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo de Angular**

   ```bash
   npm run start
   # o alternativamente
   npm run dev
   ```

4. **Inicia el servidor JSON (en una terminal separada)**

   ```bash
   npm run jserver
   ```

5. **Abre tu navegador**

   Navega a [http://localhost:4200](http://localhost:4200) para ver la aplicación.

   La API JSON estará disponible en [http://localhost:3000](http://localhost:3000).

### 🔄 Scripts Disponibles

| Script                | Comando           | Descripción                             |
| --------------------- | ----------------- | --------------------------------------- |
| **Desarrollo**        | `npm run start`   | Inicia el servidor de desarrollo        |
| **Desarrollo limpio** | `npm run dev`     | Limpia .angular y inicia el servidor    |
| **Build**             | `npm run build`   | Construye la aplicación para producción |
| **Watch**             | `npm run watch`   | Build en modo watch para desarrollo     |
| **Tests**             | `npm run test`    | Ejecuta las pruebas unitarias           |
| **JSON Server**       | `npm run jserver` | Inicia el servidor de datos mock        |

## 🎯 Características Técnicas Avanzadas

### 📊 **Signals Implementation**

```typescript
// Ejemplo de uso de signals en el componente de paginación
export class Pagination {
  // Input signals
  pages = input<number>(0);
  currentPage = input<number>(1);
  perPage = input<number>(10);
  totalItems = input<number>(0);

  // Linked signal para estado activo
  activePage = linkedSignal(this.currentPage);

  // Computed signals para datos derivados
  recordsInfo = computed(() => {
    const current = this.currentPage();
    const perPage = this.perPage();
    const total = this.totalItems();

    const start = (current - 1) * perPage + 1;
    const end = Math.min(current * perPage, total);

    return `${start}-${end} de ${total} registros`;
  });
}
```

### 🔄 **rxResource para Datos Reactivos**

```typescript
// Uso avanzado de rxResource con combineLatest
public allPostsRs = rxResource({
  stream: () =>
    combineLatest([
      this.route.queryParams.pipe(map((params) => +params['_page'] || 1)),
      this.route.queryParams.pipe(map((params) => +params['_per_page'] || 10)),
    ]).pipe(
      switchMap(([currentPage, perPage]) =>
        this.postService.getAllPosts({
          _page: currentPage,
          _per_page: perPage
        })
      )
    )
});
```

### 🎨 **Control Flow Moderno**

```html
<!-- Uso del nuevo control flow nativo de Angular -->
@if (allPostsRs.isLoading()) {
<is-loading />
} @else if (!allPostsRs.hasValue()) {
<is-empty />
} @else if (allPostsRs.error()) {
<is-error />
} @else if (allPostsRs.hasValue()) {
<!-- Contenido de datos -->
@for (post of allPostsRs.value().data; track $index) {
<post-preview-card [post]="post" />
} }
```

## 🎨 Guía de Estilos y Diseño

### 🌈 **Sistema de Colores**

- **Primarios**: Azul (#3b82f6) para elementos interactivos
- **Secundarios**: Grises (#374151, #6b7280) para texto y bordes
- **Estados**:
  - Verde para éxito
  - Rojo para errores
  - Amarillo para advertencias
  - Azul claro para información

### 📱 **Responsive Breakpoints**

```css
/* Mobile First Approach */
@media (max-width: 480px) {
  /* Móviles pequeños */
}
@media (max-width: 768px) {
  /* Tablets */
}
@media (max-width: 1024px) {
  /* Laptops */
}
@media (min-width: 1025px) {
  /* Desktops */
}
```

### ♿ **Accesibilidad**

- **ARIA labels** en todos los elementos interactivos
- **Navegación por teclado** completa
- **Contraste de colores** WCAG AA compliant
- **Screen reader** friendly
- **Focus indicators** visibles

## 🔧 Configuración del Entorno

### 📝 **Variables de Entorno**

```typescript
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: "http://localhost:3000", // URL del JSON Server
};

// src/environments/environment.development.ts
export const environment = {
  production: true,
  apiUrl: "https://your-api-url.com", // URL de producción
};
```

### ⚙️ **Configuración de TailwindCSS**

```javascript
// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      // Extensiones personalizadas
    },
  },
  plugins: [
    require("@tailwindcss/forms"), // Para formularios estilizados
  ],
};
```

## 📚 Datos de Ejemplo

La aplicación incluye una base de datos JSON con **100+ posts** de ejemplo que incluyen:

- **Títulos** atractivos y variados
- **Categorías**: Programación, Tecnología, Lifestyle, etc.
- **Tags** relevantes para cada post
- **Autores** diversos
- **Fechas** distribuidas cronológicamente
- **Contenido** descriptivo para cada post

## 🤝 Contribuciones

¡Las contribuciones son bienvenidas! Si quieres contribuir:

1. **Fork** el proyecto
2. **Crea** una rama para tu feature (`git checkout -b feature/nueva-caracteristica`)
3. **Commit** tus cambios (`git commit -m 'Agrega nueva característica'`)
4. **Push** a la rama (`git push origin feature/nueva-caracteristica`)
5. **Abre** un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.

## 🏆 Mejores Prácticas Implementadas

### ✅ **Angular Best Practices**

- Standalone Components (sin NgModules)
- OnPush Change Detection Strategy
- Signals para estado reactivo
- Control Flow nativo
- Input/Output functions en lugar de decorators
- Inject() function en lugar de constructor injection

### ✅ **TypeScript Best Practices**

- Strict type checking habilitado
- Interfaces bien definidas
- Evita el uso de `any`
- Type inference donde es apropiado

### ✅ **Performance Best Practices**

- Lazy loading de rutas
- Track functions en loops
- Optimización de Change Detection
- Tree-shaking friendly

### ✅ **UX/UI Best Practices**

- Responsive design mobile-first
- Loading states informativos
- Error handling elegante
- Accesibilidad completa

## 🔗 Enlaces Útiles

- [Documentación de Angular](https://angular.dev/)
- [Angular Signals Guide](https://angular.dev/guide/signals)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [RxJS Documentation](https://rxjs.dev/)

---

<div align="center">

**⭐ Si te gusta este proyecto, no olvides darle una estrella ⭐**

Hecho con ❤️ por [jebcdev](https://github.com/jebcdev)

</div>
