import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RecipesService } from '../recipes/recipes.service';
import { Recipe } from '../recipes/recipe.model';
import { AuthService } from '@auth0/auth0-angular';   // 👈 ajout

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <section class="container p-4">
    <h1>Recettes</h1>

    <!-- Formulaire visible uniquement si l’utilisateur est connecté -->
    <div *ngIf="(auth.isAuthenticated$ | async) === true" class="card p-3 mb-4">
      <h2>Ajouter une recette</h2>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <input placeholder="Titre" formControlName="title" />
        <textarea placeholder="Description" formControlName="description"></textarea>
        <button type="submit" [disabled]="form.invalid">Envoyer</button>
      </form>
    </div>

    <ul class="list">
      <li *ngFor="let r of recipes" class="mb-3">
        <h3>{{ r.title }}</h3>
        <p *ngIf="r.description">{{ r.description }}</p>
        <small>Auteur: {{ r.author }}</small>
      </li>
    </ul>
  </section>`
})
export class HomeComponent implements OnInit {
  recipes: Recipe[] = [];

  form = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(120)]],
    description: ['', [Validators.maxLength(1000)]],
  });

  // 👇 AuthService est public pour l’utiliser dans le template
  constructor(
    private fb: FormBuilder,
    private api: RecipesService,
    public auth: AuthService
  ) {}

  ngOnInit(){ this.load(); }

  load(){ 
    this.api.getAll().subscribe(r => this.recipes = r); 
  }

  submit(){
    if (this.form.invalid) return;
    this.api.add(this.form.value as any).subscribe(newR => {
      this.recipes = [newR, ...this.recipes];
      this.form.reset();
    });
  }
}
