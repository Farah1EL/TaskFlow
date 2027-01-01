import { Component, OnInit, inject, signal } from '@angular/core';
import { RecetteService } from '../recette.service';
import { Recette } from '../recette.model';

@Component({
  selector: 'app-recette-list',
  imports: [],
  templateUrl: './recette-list.html',
  styleUrl: './recette-list.css',
})
export class RecetteList implements OnInit {
  private recetteService = inject(RecetteService);

  recettes = signal<Recette[]>([]);
  chargement = signal(true);
  erreur = signal('');

  ngOnInit() {
    this.recetteService.getRecettes().subscribe({
      next: (data) => {
        this.recettes.set(data);
        this.chargement.set(false);
      },
      error: () => {
        this.erreur.set('Erreur lors du chargement des recettes.');
        this.chargement.set(false);
      },
    });
  }
}