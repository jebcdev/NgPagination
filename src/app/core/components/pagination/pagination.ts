import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  output,
} from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'pagination',
  imports: [RouterLink],
  templateUrl: './pagination.html',
  styles: [
    `
      .pagination-wrapper {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        align-items: center;
        width: 100%;
      }

      .pagination-controls {
        display: flex;
        flex-direction: row;
        gap: 1rem;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        width: 100%;
      }

      .per-page-selector {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex-shrink: 0;
      }

      .per-page-label {
        font-size: 0.8125rem;
        font-weight: 500;
        color: #374151;
        white-space: nowrap;
      }

      .per-page-dropdown {
        appearance: none;
        background: #ffffff;
        border: 1px solid #d1d5db;
        border-radius: 0.375rem;
        padding: 0.25rem 1.75rem 0.25rem 0.5rem;
        font-size: 0.8125rem;
        font-weight: 500;
        color: #374151;
        cursor: pointer;
        transition: all 0.2s cubic-bezier(0, 0, 0.2, 1);
        outline: none;
        min-width: 70px;
        background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%236B7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E");
        background-position: right 0.5rem center;
        background-repeat: no-repeat;
        background-size: 0.75rem 0.75rem;
      }

      .per-page-dropdown:hover {
        border-color: #9ca3af;
        background-color: #f9fafb;
      }

      .per-page-dropdown:focus {
        border-color: #3b82f6;
        outline: 2px solid transparent;
        outline-offset: 2px;
        box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.1);
      }

      .per-page-info {
        font-size: 0.75rem;
        color: #6b7280;
        white-space: nowrap;
        flex-shrink: 0;
      }

      .pagination-container {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 0.5rem;
        overflow: hidden;
        flex-wrap: wrap;
        gap: 0.25rem;
      }

      .pagination-btn {
        display: inline-flex;
        height: 3rem;
        min-height: 3rem;
        flex-shrink: 0;
        cursor: pointer;
        user-select: none;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        border-radius: 0.375rem;
        border: 1px solid #d1d5db;
        padding: 0 1rem;
        text-align: center;
        font-size: 0.875rem;
        font-weight: 600;
        line-height: 1em;
        gap: 0.5rem;
        text-decoration: none;
        transition: all 0.2s cubic-bezier(0, 0, 0.2, 1);
        background-color: #ffffff;
        color: #374151;
        outline: 2px solid transparent;
        outline-offset: 2px;
        font-family: inherit;
        min-width: 3rem;
      }

      .pagination-btn:hover {
        background-color: #f9fafb;
        border-color: #9ca3af;
        transform: translateY(-1px);
      }

      .pagination-btn:focus {
        outline: 2px solid #3b82f6;
        outline-offset: 2px;
      }

      .pagination-btn:active {
        transform: scale(0.95);
      }

      .pagination-btn-active {
        background-color: #3b82f6 !important;
        border-color: #3b82f6 !important;
        color: #ffffff !important;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      }

      .pagination-btn-active:hover {
        background-color: #2563eb !important;
        border-color: #2563eb !important;
        transform: translateY(-1px);
      }

      /* Dark theme support */
      @media (prefers-color-scheme: dark) {
        .per-page-label {
          color: #d1d5db;
        }

        .per-page-dropdown {
          background-color: #374151;
          color: #d1d5db;
          border-color: #4b5563;
          background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%23D1D5DB' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3E%3C/svg%3E");
        }

        .per-page-dropdown:hover {
          background-color: #4b5563;
          border-color: #6b7280;
        }

        .per-page-dropdown:focus {
          border-color: #3b82f6;
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
        }

        .per-page-info {
          color: #9ca3af;
        }

        .pagination-btn {
          background-color: #374151;
          color: #d1d5db;
          border-color: #4b5563;
        }

        .pagination-btn:hover {
          background-color: #4b5563;
          border-color: #6b7280;
        }

        .pagination-btn-active {
          background-color: #3b82f6 !important;
          border-color: #3b82f6 !important;
          color: #ffffff !important;
        }

        .pagination-btn-active:hover {
          background-color: #2563eb !important;
          border-color: #2563eb !important;
        }
      }

      /* Responsive Design */
      @media (max-width: 768px) {
        .pagination-controls {
          flex-direction: column;
          gap: 0.75rem;
        }

        .per-page-selector {
          gap: 0.375rem;
        }

        .per-page-label {
          font-size: 0.75rem;
        }

        .per-page-dropdown {
          padding: 0.25rem 1.5rem 0.25rem 0.375rem;
          font-size: 0.75rem;
          min-width: 60px;
        }

        .pagination-container {
          gap: 0.125rem;
        }

        .pagination-btn {
          height: 2rem;
          min-height: 2rem;
          padding: 0 0.5rem;
          font-size: 0.75rem;
          min-width: 2rem;
        }

        .per-page-info {
          font-size: 0.6875rem;
        }
      }

      @media (max-width: 480px) {
        .pagination-wrapper {
          gap: 0.375rem;
        }

        .pagination-controls {
          gap: 0.5rem;
        }

        .per-page-selector {
          justify-content: center;
        }

        .pagination-container {
          width: 100%;
          justify-content: center;
          overflow-x: auto;
          padding: 0.125rem;
        }

        .pagination-btn {
          height: 1.75rem;
          min-height: 1.75rem;
          padding: 0 0.375rem;
          font-size: 0.6875rem;
          min-width: 1.75rem;
        }
      }

      /* Extra responsive for very small screens */
      @media (max-width: 360px) {
        .per-page-selector {
          flex-wrap: wrap;
          justify-content: center;
        }

        .per-page-label {
          font-size: 0.6875rem;
        }

        .per-page-dropdown {
          font-size: 0.6875rem;
          padding: 0.125rem 1.25rem 0.125rem 0.25rem;
          min-width: 50px;
        }

        .pagination-btn {
          height: 1.5rem;
          min-height: 1.5rem;
          padding: 0 0.25rem;
          font-size: 0.625rem;
          min-width: 1.5rem;
        }

        .per-page-info {
          font-size: 0.625rem;
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pagination {
  pages = input<number>(0);
  currentPage = input<number>(1);
  perPage = input<number>(10);
  totalItems = input<number>(0);
  showPerPageSelector = input<boolean>(true);
  perPageOptions = input<number[]>([5, 10, 15, 20, 25, 50, 100]);

  // Output para comunicar cambios
  perPageChange = output<number>();

  activePage = linkedSignal(this.currentPage);

  // Computed para opciones del selector
  availablePerPageOptions = computed(() => {
    const options = this.perPageOptions();
    const current = this.perPage();

    // Asegurar que la opción actual esté incluida
    if (!options.includes(current)) {
      return [...options, current].sort((a, b) => a - b);
    }
    return options.sort((a, b) => a - b);
  });

  // Computed para información de registros
  recordsInfo = computed(() => {
    const current = this.currentPage();
    const perPage = this.perPage();
    const total = this.totalItems();

    if (total === 0) return 'Sin registros';

    const start = (current - 1) * perPage + 1;
    const end = Math.min(current * perPage, total);

    return `${start}-${end} de ${total} registros`;
  });

  getPagesList = computed(() => {
    return Array.from({ length: this.pages() }, (_, i) => i + 1);
  });

  // Método para manejar cambio de registros por página
  onPerPageChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const newPerPage = parseInt(target.value, 10);

    if (!isNaN(newPerPage) && newPerPage > 0) {
      this.perPageChange.emit(newPerPage);
    }
  }
}
