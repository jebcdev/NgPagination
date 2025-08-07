import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { iPagination, PaginationService, Pagination } from '@app/core/components/pagination';
import { PostPreviewCard } from '@app/core/components/post-preview-card/post-preview-card';
import { IsEmptyComponent, IsErrorComponent, IsLoadingComponent } from "@app/core/components/resource-status"
import { PostService } from '@app/services';
import { combineLatest, map, switchMap } from 'rxjs';

@Component({
  selector: 'index-page',
  imports: [CommonModule, IsEmptyComponent, IsErrorComponent, IsLoadingComponent, PostPreviewCard, Pagination],
  templateUrl: './index-page.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IndexPage {
  private route: ActivatedRoute = inject(ActivatedRoute);
  private router: Router = inject(Router);
  public paginationService: PaginationService = inject(PaginationService);
  public postService: PostService = inject(PostService);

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

  paginationData = computed<iPagination | null>(() => {
    const data = this.allPostsRs.value();
    if (!data) return null;

    // extraer datos de paginacion

    const { data: items, ...pagination } = data;
    return pagination as iPagination;
  });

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
}

export default IndexPage;
