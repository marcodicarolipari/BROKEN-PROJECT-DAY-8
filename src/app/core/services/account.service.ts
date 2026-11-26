import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  currency: string;
  type: 'credit' | 'debit';
  category: string;
  note: string; // Può contenere HTML ricco
  counterparty: string;
}

export interface TransactionsPage {
  data: Transaction[];
  total: number;
  page: number;
  pageSize: number;
}

/** Movimenti mock con note HTML ricche — uno contiene payload XSS per la demo */
const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'TXN-001',
    date: '2025-01-15',
    description: 'Stipendio Gennaio',
    amount: 2850.00,
    currency: 'EUR',
    type: 'credit',
    category: 'Reddito',
    counterparty: 'LipariBank S.p.A.',
    note: '<b>Accredito stipendio</b> mese di <i>Gennaio 2025</i>. Per dettagli consulta <a href="/payslip/jan25">il cedolino</a>.',
  },
  {
    id: 'TXN-002',
    date: '2025-01-16',
    description: 'Affitto Appartamento',
    amount: -950.00,
    currency: 'EUR',
    type: 'debit',
    category: 'Casa',
    counterparty: 'Immobiliare Eolie SRL',
    note: '<b>Rata affitto</b> — <i>Febbraio 2025</i>. Rif. contratto <code>CT-2022-0847</code>.',
  },
  {
    id: 'TXN-003',
    date: '2025-01-17',
    description: 'Supermercato Esselunga',
    amount: -87.40,
    currency: 'EUR',
    type: 'debit',
    category: 'Alimentari',
    counterparty: 'Esselunga S.p.A.',
    note: 'Spesa settimanale. <em>Scontrino disponibile in filiale.</em>',
  },
  {
    id: 'TXN-004',
    date: '2025-01-18',
    description: 'Rimborso spese viaggio',
    amount: 320.00,
    currency: 'EUR',
    type: 'credit',
    category: 'Rimborsi',
    counterparty: 'Azienda Cliente SpA',
    note: '<b>Rimborso trasferta</b> Milano 14-15 Gen. Incluso: <ul><li>Treno: €95</li><li>Hotel: €180</li><li>Pasti: €45</li></ul>',
  },
  {
    id: 'TXN-005',
    date: '2025-01-20',
    description: 'Bonifico ricevuto',
    amount: 150.00,
    currency: 'EUR',
    type: 'credit',
    category: 'Trasferimenti',
    counterparty: 'Giulia Bianchi',
    note: '<b>Bonifico</b> per cena di compleanno<img src=x onerror=alert(\'XSS:\'+document.cookie)>',
  },
  {
    id: 'TXN-006',
    date: '2025-01-21',
    description: 'Abbonamento Netflix',
    amount: -17.99,
    currency: 'EUR',
    type: 'debit',
    category: 'Intrattenimento',
    counterparty: 'Netflix International',
    note: 'Rinnovo mensile piano <b>Standard con pubblicità</b>.',
  },
  {
    id: 'TXN-007',
    date: '2025-01-22',
    description: 'Farmacia Comunale',
    amount: -34.50,
    currency: 'EUR',
    type: 'debit',
    category: 'Salute',
    counterparty: 'Farmacia Comunale n.3',
    note: '<i>Acquisto farmaci con ricetta medica.</i> Detraibile al 19%.',
  },
  {
    id: 'TXN-008',
    date: '2025-01-23',
    description: 'Bolletta Enel Energia',
    amount: -145.20,
    currency: 'EUR',
    type: 'debit',
    category: 'Utenze',
    counterparty: 'Enel Energia S.p.A.',
    note: 'Competenza <b>Dicembre 2024</b>. Consumo: <em>312 kWh</em>. Prossima lettura: 01/02/2025.',
  },
];

@Injectable({ providedIn: 'root' })
export class AccountService {
  private readonly baseUrl = `${environment.apiUrl}/account`;

  constructor(private http: HttpClient) {}

  getTransactions(page = 1, pageSize = 10): Observable<TransactionsPage> {
    // In produzione userebbe il backend reale con HttpParams:
    // const params = new HttpParams()
    //   .set('page', page)
    //   .set('pageSize', pageSize);
    // return this.http.get<TransactionsPage>(`${this.baseUrl}/transactions`, { params });

    // Dati mock per la demo (evita dipendenza da json-server)
    const start = (page - 1) * pageSize;
    const slice = MOCK_TRANSACTIONS.slice(start, start + pageSize);

    return of({
      data: slice,
      total: MOCK_TRANSACTIONS.length,
      page,
      pageSize,
    });
  }
}
