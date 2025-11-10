import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { User } from '../interfaces/user';
import { environment } from '../../environment/environment';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly URL_API = `${environment.apiUrl}/users`;

  constructor(private readonly _http: HttpClient) { }

  private handleError(error: any) {
    return throwError(() => error);
  }

  getUsers(
    page = 1,
    limit = 5,
    search = ''
  ): Observable<{ data: User[]; total: number }> {
    let params = new HttpParams()
      .set('_page', page.toString())
      .set('_limit', limit.toString());

    if (search) {
      params = params.set('name_like', search);
    }

    return this._http
      .get<User[]>(this.URL_API, { params, observe: 'response' })
      .pipe(
        map((res: HttpResponse<User[]>) => ({
          data: res.body ?? [],
          total: Number(res.headers.get('x-total-count') ?? res.body?.length ?? 0)
        })),
        catchError(err => this.handleError(err))
      );
  }

  getById(id: number): Observable<User> {
    return this._http
      .get<User>(`${this.URL_API}/${id}`)
      .pipe(catchError(err => this.handleError(err)));
  }

  create(user: User): Observable<User> {
    return this._http
      .post<User>(this.URL_API, user)
      .pipe(catchError(err => this.handleError(err)));
  }

  update(id: number, user: User): Observable<User> {
    return this._http
      .put<User>(`${this.URL_API}/${id}`, user)
      .pipe(catchError(err => this.handleError(err)));
  }

  delete(id: number): Observable<void> {
    return this._http
      .delete<void>(`${this.URL_API}/${id}`)
      .pipe(catchError(err => this.handleError(err)));
  }
}
