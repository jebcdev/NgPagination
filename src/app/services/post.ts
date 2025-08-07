import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject, resource } from '@angular/core';
import { PostsResponse, PaginationParams } from '@app/interfaces';
import { environment } from '@environments/environment';
import { Observable, delay, firstValueFrom, lastValueFrom } from 'rxjs';
const POSTS_API_URL: string = `${environment.apiUrl}/posts`;
@Injectable({
  providedIn: 'root',
})
export class PostService {
  private _http: HttpClient = inject(HttpClient);

  public getAllPosts(
    paginationParams: PaginationParams = {}
  ): Observable<PostsResponse> {
    const params = new HttpParams({
      fromObject: {
        _page: (paginationParams._page || 1).toString(),
        _per_page: (paginationParams._per_page || 10).toString(),
      }
    });

    return this._http.get<PostsResponse>(POSTS_API_URL, { params });
  }

}
