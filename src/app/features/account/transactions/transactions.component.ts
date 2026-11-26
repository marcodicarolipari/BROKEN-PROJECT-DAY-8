import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';

import { AccountService, Transaction, TransactionsPage } from '../../../core/services/account.service';
import { NotificationService, Notification } from '../../../core/services/notification.service';
import { TransactionNoteComponent } from './transaction-note/transaction-note.component';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe, TransactionNoteComponent],
  template: `
    <!-- Toast notifications -->
    <div class="notifications-container">
      @for (n of notificationSvc.notifications(); track n.id) {
        <div class="toast" [class]="'toast--' + n.type">
          <span class="toast-icon">{{ toastIcon(n.type) }}</span>
          <span class="toast-message">{{ n.message }}</span>
          <button class="toast-close" (click)="notificationSvc.dismiss(n.id)">✕</button>
        </div>
      }
    </div>

    <div class="page-wrapper">
      <section class="page-header">
        <div>
          <h2 class="page-title">Movimenti del conto</h2>
          <p class="page-subtitle">
            Conto corrente •••• 4821 — Saldo disponibile:
            <strong>{{ balance | currency:'EUR':'symbol':'1.2-2':'it' }}</strong>
          </p>
        </div>
        <div class="header-actions">
          <button class="btn btn-secondary" (click)="simulateError500()">
            Simula Errore 500
          </button>
          <button class="btn btn-primary" (click)="load()">
            Aggiorna
          </button>
        </div>
      </section>

      @if (loading()) {
        <div class="loading-state">
          <div class="spinner"></div>
          <p>Caricamento movimenti...</p>
        </div>
      }

      @if (!loading() && transactions().length === 0) {
        <div class="empty-state">
          <p>Nessun movimento trovato.</p>
        </div>
      }

      @if (!loading() && transactions().length > 0) {
        <div class="transactions-card">
          <table class="transactions-table">
            <thead>
              <tr>
                <th>Data</th>
                <th>Descrizione</th>
                <th>Controparte</th>
                <th>Categoria</th>
                <th class="text-right">Importo</th>
              </tr>
            </thead>
            <tbody>
              @for (tx of transactions(); track tx.id) {
                <tr class="tx-row">
                  <td class="tx-date">{{ tx.date | date:'dd/MM/yyyy':'':'it' }}</td>
                  <td class="tx-desc">
                    <div class="tx-desc-text">{{ tx.description }}</div>
                    <app-transaction-note [note]="tx.note" />
                  </td>
                  <td class="tx-counterparty">{{ tx.counterparty }}</td>
                  <td>
                    <span class="badge badge-category">{{ tx.category }}</span>
                  </td>
                  <td class="tx-amount text-right">
                    <span [class]="tx.type === 'credit' ? 'amount-credit' : 'amount-debit'">
                      {{ tx.type === 'credit' ? '+' : '' }}{{ tx.amount | currency:'EUR':'symbol':'1.2-2':'it' }}
                    </span>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Paginazione -->
        <div class="pagination">
          <button
            class="btn btn-ghost"
            [disabled]="currentPage() === 1"
            (click)="prevPage()"
          >← Precedente</button>
          <span class="pagination-info">
            Pagina {{ currentPage() }} di {{ totalPages() }}
            ({{ totalItems() }} movimenti)
          </span>
          <button
            class="btn btn-ghost"
            [disabled]="currentPage() >= totalPages()"
            (click)="nextPage()"
          >Successiva →</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .notifications-container {
      position: fixed;
      top: 1rem;
      right: 1rem;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: .5rem;
      max-width: 420px;
    }
    .toast {
      display: flex;
      align-items: flex-start;
      gap: .75rem;
      padding: .75rem 1rem;
      border-radius: 6px;
      box-shadow: 0 4px 12px rgba(0,0,0,.15);
      animation: slideIn .25s ease;
      background: white;
      border-left: 4px solid #6c757d;
    }
    .toast--error   { border-color: #dc3545; background: #fff5f5; }
    .toast--warning { border-color: #fd7e14; background: #fff9f0; }
    .toast--success { border-color: #28a745; background: #f0fff4; }
    .toast--info    { border-color: #17a2b8; background: #f0faff; }
    .toast-icon { font-size: 1.1rem; }
    .toast-message { flex: 1; font-size: .875rem; line-height: 1.4; color: #333; }
    .toast-close {
      background: none;
      border: none;
      cursor: pointer;
      color: #6c757d;
      font-size: .85rem;
      padding: 0;
      line-height: 1;
    }
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to   { transform: translateX(0);   opacity: 1; }
    }

    .page-wrapper { max-width: 1100px; margin: 0 auto; padding: 2rem 1.5rem; }
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1.5rem;
    }
    .page-title { margin: 0 0 .25rem; font-size: 1.5rem; color: #1a3a6b; font-weight: 700; }
    .page-subtitle { margin: 0; color: #6c757d; font-size: .9rem; }
    .header-actions { display: flex; gap: .75rem; }

    .btn {
      padding: .5rem 1.25rem;
      border-radius: 5px;
      font-size: .875rem;
      font-weight: 500;
      cursor: pointer;
      border: none;
      transition: all .2s;
    }
    .btn-primary { background: #1a3a6b; color: white; }
    .btn-primary:hover { background: #0d2240; }
    .btn-secondary { background: white; color: #1a3a6b; border: 1px solid #1a3a6b; }
    .btn-secondary:hover { background: #f0f4f8; }
    .btn-ghost { background: white; color: #495057; border: 1px solid #dee2e6; }
    .btn-ghost:hover:not(:disabled) { background: #f8f9fa; }
    .btn-ghost:disabled { opacity: .4; cursor: default; }

    .loading-state, .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      color: #6c757d;
    }
    .spinner {
      width: 40px; height: 40px;
      border: 4px solid #dee2e6;
      border-top-color: #1a3a6b;
      border-radius: 50%;
      animation: spin .8s linear infinite;
      margin: 0 auto 1rem;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .transactions-card {
      background: white;
      border-radius: 8px;
      box-shadow: 0 1px 4px rgba(0,0,0,.1);
      overflow: hidden;
    }
    .transactions-table {
      width: 100%;
      border-collapse: collapse;
    }
    .transactions-table thead tr {
      background: #f8f9fa;
      border-bottom: 2px solid #dee2e6;
    }
    .transactions-table th {
      padding: .75rem 1rem;
      font-size: .8rem;
      text-transform: uppercase;
      letter-spacing: .5px;
      color: #6c757d;
      font-weight: 600;
      white-space: nowrap;
    }
    .tx-row {
      border-bottom: 1px solid #f0f0f0;
      transition: background .15s;
    }
    .tx-row:last-child { border-bottom: none; }
    .tx-row:hover { background: #fafbfc; }
    .transactions-table td { padding: .85rem 1rem; vertical-align: top; }
    .tx-date { font-size: .85rem; color: #6c757d; white-space: nowrap; }
    .tx-desc-text { font-weight: 500; color: #212529; margin-bottom: .25rem; }
    .tx-counterparty { font-size: .85rem; color: #6c757d; }
    .badge-category {
      background: #e9ecef;
      color: #495057;
      padding: .2rem .6rem;
      border-radius: 20px;
      font-size: .75rem;
      font-weight: 500;
      white-space: nowrap;
    }
    .text-right { text-align: right; }
    .amount-credit { color: #28a745; font-weight: 600; font-size: .95rem; }
    .amount-debit  { color: #dc3545; font-weight: 600; font-size: .95rem; }

    .pagination {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 1.25rem;
      padding: .5rem 0;
    }
    .pagination-info { font-size: .875rem; color: #6c757d; }
  `],
})
export class TransactionsComponent implements OnInit {
  private accountSvc = inject(AccountService);
  notificationSvc = inject(NotificationService);

  readonly balance = 3_285.41;
  readonly transactions = signal<Transaction[]>([]);
  readonly loading = signal(false);
  readonly currentPage = signal(1);
  readonly totalItems = signal(0);
  readonly pageSize = 5;

  get totalPages(): () => number {
    return () => Math.ceil(this.totalItems() / this.pageSize);
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.accountSvc.getTransactions(this.currentPage(), this.pageSize).subscribe({
      next: (page: TransactionsPage) => {
        this.transactions.set(page.data);
        this.totalItems.set(page.total);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  prevPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update((p) => p - 1);
      this.load();
    }
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update((p) => p + 1);
      this.load();
    }
  }

  simulateError500(): void {
    const fakeError = {
      status: 500,
      error: {
        message:
          'NullReferenceException at AccountController.GetTransactions() in /src/Api/Controllers/AccountController.cs:line 247 — Object reference not set to an instance of an object.',
      },
    };
    // Trigger manuale dell'error interceptor per la demo
    this.notificationSvc.showError(
      fakeError.error.message
    );
  }

  toastIcon(type: Notification['type']): string {
    const icons: Record<Notification['type'], string> = {
      error: '❌',
      warning: '⚠️',
      success: '✅',
      info: 'ℹ️',
    };
    return icons[type];
  }
}
