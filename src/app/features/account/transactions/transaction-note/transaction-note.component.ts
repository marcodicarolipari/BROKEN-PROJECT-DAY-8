import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-transaction-note',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="transaction-note">
      <span class="note-label">Nota:</span>
      <div class="note-content" [innerHTML]="sanitizedNote"></div>
    </div>
  `,
  styles: [`
    .transaction-note {
      display: flex;
      gap: .5rem;
      align-items: flex-start;
      font-size: .85rem;
      color: #555;
      margin-top: .4rem;
      padding: .4rem .75rem;
      background: #f8f9fa;
      border-left: 3px solid #adb5bd;
      border-radius: 0 4px 4px 0;
    }
    .note-label {
      font-weight: 600;
      color: #6c757d;
      white-space: nowrap;
    }
    .note-content {
      flex: 1;
      line-height: 1.5;
    }
    .note-content a { color: #1a3a6b; }
    .note-content code {
      background: #e9ecef;
      padding: .1rem .3rem;
      border-radius: 3px;
      font-size: .8rem;
    }
    .note-content ul { margin: .25rem 0 0 1rem; padding: 0; }
    .note-content li { margin-bottom: .1rem; }
  `],
})
export class TransactionNoteComponent implements OnChanges {
  @Input({ required: true }) note!: string;
  sanitizedNote: SafeHtml = '';

  constructor(private sanitizer: DomSanitizer) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['note']) {
      this.sanitizedNote = this.sanitizer.sanitize(1, this.note) || '';
    }
  }
}
