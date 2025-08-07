 # Pagination Component - Guía de Uso

Un componente de paginación completamente independiente, responsivo y configurable para Angular 20+ con signals.

## 🚀 Características

- ✅ **Selector de registros por página** integrado
- ✅ **Información de registros** ("1-10 de 100 registros")
- ✅ **Navegación por páginas** con botones
- ✅ **Diseño compacto** y responsivo
- ✅ **Dark mode** automático
- ✅ **Accesibilidad completa** (ARIA)
- ✅ **Totalmente independiente** - sin dependencias externas

## 📦 Instalación

El componente ya está disponible en `@app/core/components/pagination`. Solo importa y usa.

```typescript
import { Pagination, PaginationService, iPagination } from '@app/core/components/pagination';
```

## 🔧 Configuración del Servicio

### 1. Inyectar servicios necesarios

```typescript
export class MyPage {
  private route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);
  public paginationService: PaginationService = inject(PaginationService);
  private myDataService = inject(MyDataService);
```

### 2. Configurar el rxResource

```typescript
public dataRs = rxResource({
  stream: () =>
    combineLatest([
      this.route.queryParams.pipe(map((params) => +params['_page'] || 1)),
      this.route.queryParams.pipe(map((params) => +params['_per_page'] || 10)),
    ]).pipe(
      switchMap(([currentPage, perPage]) =>
        this.myDataService.getData({
          _page: currentPage,
          _per_page: perPage
        })
      )
    )
});
```

### 3. Extraer datos de paginación

```typescript
paginationData = computed<iPagination | null>(() => {
  const data = this.dataRs.value();
  if (!data) return null;

  // Extraer datos de paginación (separar items de metadata)
  const { data: items, ...pagination } = data;
  return pagination as iPagination;
});
```

### 4. Manejar cambios de registros por página

```typescript
// Método para manejar cambios en registros por página
onPerPageChange(newPerPage: number): void {
  this.router.navigate([], {
    relativeTo: this.route,
    queryParams: { 
      _page: 1, // Resetear a la primera página
      _per_page: newPerPage 
    },
    queryParamsHandling: 'merge'
  });
}
```

## 🎨 Uso en Template

### Configuración básica

```html
@if(paginationData()) {
  <pagination
    [pages]="dataRs.value().pages!"
    [currentPage]="paginationService.currentPage()"
    [perPage]="paginationService.perPage()"
    [totalItems]="dataRs.value().items!"
    (perPageChange)="onPerPageChange($event)"
  />
}
```

### Configuración completa con todas las opciones

```html
@if(paginationData()) {
  <pagination
    [pages]="dataRs.value().pages!"
    [currentPage]="paginationService.currentPage()"
    [perPage]="paginationService.perPage()"
    [totalItems]="dataRs.value().items!"
    [showPerPageSelector]="true"
    [perPageOptions]="[5, 10, 20, 50, 100]"
    (perPageChange)="onPerPageChange($event)"
  />
}
```

## ⚙️ Propiedades del Componente

### Inputs (Configuración)

| Propiedad | Tipo | Default | Descripción |
|-----------|------|---------|-------------|
| `pages` | `number` | `0` | **Requerido**: Número total de páginas |
| `currentPage` | `number` | `1` | **Requerido**: Página actual |
| `perPage` | `number` | `10` | **Requerido**: Registros por página |
| `totalItems` | `number` | `0` | **Requerido**: Total de registros |
| `showPerPageSelector` | `boolean` | `true` | Mostrar/ocultar selector de registros |
| `perPageOptions` | `number[]` | `[5,10,15,20,25,50,100]` | Opciones disponibles en el selector |

### Outputs (Eventos)

| Evento | Tipo | Descripción |
|--------|------|-------------|
| `perPageChange` | `EventEmitter<number>` | Se emite cuando cambia la cantidad de registros por página |

## 🔄 Configuración del Backend/API

Tu API debe retornar datos en este formato:

```json
{
  "data": [...], // Array con los elementos de la página actual
  "first": 1,
  "prev": null,
  "next": 2,
  "last": 10,
  "pages": 10,
  "items": 100
}
```

### Parámetros que envía el componente:

- `_page`: Número de página (1, 2, 3, ...)
- `_per_page`: Registros por página (5, 10, 15, ...)

## 📱 Responsividad

El componente se adapta automáticamente:

- **Desktop**: Layout horizontal compacto
- **Tablet**: Layout vertical con elementos centrados
- **Mobile**: Elementos más pequeños con scroll horizontal
- **Small**: Diseño ultra compacto para pantallas muy pequeñas

## 🎯 Ejemplo Completo

```typescript
// my-page.ts
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { iPagination, PaginationService, Pagination } from '@app/core/components/pagination';
import { MyDataService } from '@app/services';
import { combineLatest, map, switchMap } from 'rxjs';

@Component({
  selector: 'my-page',
  imports: [CommonModule, Pagination],
  template: `
    @if (dataRs.isLoading()) {
      <div>Cargando...</div>
    } @else if (dataRs.hasValue()) {
      <!-- Datos -->
      <div class="data-grid">
        @for (item of dataRs.value().data; track item.id) {
          <div>{{ item.title }}</div>
        }
      </div>
      
      <!-- Paginación -->
      @if(paginationData()) {
        <pagination
          [pages]="dataRs.value().pages!"
          [currentPage]="paginationService.currentPage()"
          [perPage]="paginationService.perPage()"
          [totalItems]="dataRs.value().items!"
          (perPageChange)="onPerPageChange($event)"
        />
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyPage {
  private route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);
  public paginationService: PaginationService = inject(PaginationService);
  private myDataService: MyDataService = inject(MyDataService);

  public dataRs = rxResource({
    stream: () =>
      combineLatest([
        this.route.queryParams.pipe(map((params) => +params['_page'] || 1)),
        this.route.queryParams.pipe(map((params) => +params['_per_page'] || 10)),
      ]).pipe(
        switchMap(([currentPage, perPage]) =>
          this.myDataService.getData({
            _page: currentPage,
            _per_page: perPage
          })
        )
      )
  });

  paginationData = computed<iPagination | null>(() => {
    const data = this.dataRs.value();
    if (!data) return null;
    const { data: items, ...pagination } = data;
    return pagination as iPagination;
  });

  onPerPageChange(newPerPage: number): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { 
        _page: 1, 
        _per_page: newPerPage 
      },
      queryParamsHandling: 'merge'
    });
  }
}
```

## 🛠️ Personalización

### Cambiar valores por defecto

En `pagination.service.ts`:

```typescript
// Cambiar registros por página por defecto
map((params) => (params.get('_per_page') ? +params.get('_per_page')! : 20)), // Cambiar 10 por 20
```

### Cambiar opciones del selector

```html
<pagination
  [perPageOptions]="[10, 25, 50, 100]"
  ...
/>
```

### Ocultar el selector

```html
<pagination
  [showPerPageSelector]="false"
  ...
/>
```

## 🔗 URLs que maneja

- `/?_page=1&_per_page=10` - Página 1, 10 registros
- `/?_page=2&_per_page=25` - Página 2, 25 registros
- `/?_page=5&_per_page=50` - Página 5, 50 registros

## ✨ Características Avanzadas

- **Sincronización automática** entre URL y componente
- **Validación de parámetros** (valores inválidos se resetean)
- **Preservación de otros query params** con `queryParamsHandling: 'merge'`
- **Reset automático** a página 1 al cambiar registros por página
- **Estados accesibles** con ARIA labels y current page

---

¡Listo para usar en cualquier aplicación Angular! 🚀