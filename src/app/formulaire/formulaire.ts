
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChampNom } from '../champ-nom/champ-nom';

@Component({
  selector: 'app-formulaire',
  standalone: true,
  imports: [FormsModule, ChampNom],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.css',
})
export class Formulaire {
  email = signal('');
  nom = signal('');

  envoyer() {
    console.log('Email :', this.email(), '| Nom :', this.nom());
  }

  effacer() {
    this.email.set('');
    this.nom.set('');
  }
}
