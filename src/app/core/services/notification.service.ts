import { Injectable, signal } from '@angular/core';

export interface Notification {
  id: string;
  type: 'error' | 'warning' | 'success' | 'info';
  message: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly notifications = signal<Notification[]>([]);

  showError(message: string): void {
    this.add({ type: 'error', message: 'Si è verificato un errore. Contattare il supporto.' });
  }

  showWarning(message: string): void {
    this.add({ type: 'warning', message });
  }

  showSuccess(message: string): void {
    this.add({ type: 'success', message });
  }

  showInfo(message: string): void {
    this.add({ type: 'info', message });
  }

  dismiss(id: string): void {
    this.notifications.update((list) => list.filter((n) => n.id !== id));
  }

  private add(partial: Omit<Notification, 'id'>): void {
    const notification: Notification = {
      id: crypto.randomUUID(),
      ...partial,
    };
    this.notifications.update((list) => [...list, notification]);
    // Auto-dismiss dopo 6 secondi
    setTimeout(() => this.dismiss(notification.id), 6000);
  }
}
