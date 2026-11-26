import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <header class="app-header">
      <div class="header-brand">
        <span class="logo">🏦</span>
        <h1>LipariBank</h1>
        <span class="tagline">Dashboard</span>
      </div>
      <nav class="header-nav">
        <span class="user-info">Benvenuto, Mario Rossi</span>
        <button class="btn-logout" (click)="logout()">Esci</button>
      </nav>
    </header>
    <main class="app-main">
      <router-outlet />
    </main>
    <footer class="app-footer">
      <p>LipariBank S.p.A. &copy; 2025 — Tutti i diritti riservati</p>
    </footer>
  `,
  styles: [`
    :host { display: flex; flex-direction: column; min-height: 100vh; }
    .app-header {
      background: linear-gradient(135deg, #1a3a6b 0%, #0d2240 100%);
      color: white;
      padding: 0 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
      box-shadow: 0 2px 8px rgba(0,0,0,.3);
    }
    .header-brand { display: flex; align-items: center; gap: .75rem; }
    .header-brand h1 { margin: 0; font-size: 1.4rem; font-weight: 700; letter-spacing: .5px; }
    .logo { font-size: 1.8rem; }
    .tagline { font-size: .75rem; opacity: .7; text-transform: uppercase; letter-spacing: 1px; }
    .header-nav { display: flex; align-items: center; gap: 1.5rem; }
    .user-info { font-size: .9rem; opacity: .9; }
    .btn-logout {
      background: rgba(255,255,255,.15);
      color: white;
      border: 1px solid rgba(255,255,255,.3);
      padding: .4rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: .85rem;
      transition: background .2s;
    }
    .btn-logout:hover { background: rgba(255,255,255,.25); }
    .app-main { flex: 1; background: #f0f4f8; }
    .app-footer {
      background: #1a3a6b;
      color: rgba(255,255,255,.6);
      text-align: center;
      padding: .75rem;
      font-size: .8rem;
    }
  `],
})
export class AppComponent {
  constructor(private auth: AuthService) {
    // Simula login all'avvio per la demo
    this.auth.login('mario.rossi@liparibank.it', 'password123').subscribe();
  }

  logout(): void {
    this.auth.logout();
  }
}
