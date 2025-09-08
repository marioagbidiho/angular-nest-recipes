import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
  <nav class="p-3 border-b flex gap-3 items-center">
    <a routerLink="/" class="font-bold">Mes recettes</a>
    <span class="flex-1"></span>
    <ng-container *ngIf="auth.isAuthenticated$ | async; else loggedOut">
      <button (click)="logout()">Logout</button>
    </ng-container>
    <ng-template #loggedOut>
      <button (click)="login()">Login</button>
    </ng-template>
  </nav>`
})
export class NavbarComponent {
  constructor(public auth: AuthService) {}
  login(){ this.auth.loginWithRedirect(); }
  logout(){ this.auth.logout({ logoutParams: { returnTo: window.location.origin } }); }
}
