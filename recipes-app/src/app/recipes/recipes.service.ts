import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Recipe } from './recipe.model';

@Injectable({ providedIn: 'root' })
export class RecipesService {
  private readonly base = `${environment.apiUrl}/recipes`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(this.base);
  }

  add(data: { title: string; description?: string }): Observable<Recipe> {
    // Le token Auth0 sera injecté automatiquement sur POST
    // grâce à l'interceptor configuré dans main.ts (allowedList).
    return this.http.post<Recipe>(this.base, data);
  }
}
