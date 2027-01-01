import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Recette, RecettesResponse } from './recette.model';

@Injectable({ providedIn: 'root' })
export class RecetteService {
  // HttpClient est un service : on l'injecte
  private http = inject(HttpClient);
  private url = 'https://dummyjson.com/recipes?limit=12';

  getRecettes(): Observable<Recette[]> {
    return this.http.get<RecettesResponse>(this.url).pipe(map((res) => res.recipes));
  }
}