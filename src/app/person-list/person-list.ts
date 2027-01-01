import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Person } from '../person/person';

interface Personne {
  id: number;
  nom: string;
  email: string;
}

@Component({
  selector: 'app-person-list',
  imports: [FormsModule, Person],
  templateUrl: './person-list.html',
  styleUrl: './person-list.css',
})
export class PersonList {
  personnes = signal<Personne[]>([
    { id: 1, nom: 'Salma Idrissi', email: 'salma@example.com' },
    { id: 2, nom: 'Omar Bennani', email: 'omar@example.com' },
  ]);

  nom = signal('');
  email = signal('');
  private prochainId = 3;

  ajouter() {
    if (!this.nom().trim() || !this.email().trim()) {
      return;
    }
    const personne = { id: this.prochainId++, nom: this.nom(), email: this.email() };
    this.personnes.update((liste) => [...liste, personne]);
    this.nom.set('');
    this.email.set('');
  }
}