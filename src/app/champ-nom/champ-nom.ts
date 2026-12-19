
import { Component, model } from '@angular/core';

@Component({
  selector: 'app-champ-nom',
  standalone: true,
  imports: [],
  templateUrl: './champ-nom.html',
  styleUrl: './champ-nom.css',
})
export class ChampNom {
  nom = model('');

  changer(event: Event) {
    const input = event.target as HTMLInputElement;
    this.nom.set(input.value);
  }
}
