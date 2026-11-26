import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly loginUrl = `${environment.apiUrl}/auth/login`;
  private accessToken: string | null = null;

  constructor(private http: HttpClient) {
    localStorage.removeItem('access_token');
  }

  login(email: string, password: string): Observable<LoginResponse> {
    // Simulazione login: in produzione chiamerebbe il backend reale
    const mockResponse: LoginResponse = {
      access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo-token',
      token_type: 'Bearer',
      expires_in: 3600,
    };

    return of(mockResponse).pipe(
      tap((res) => this.saveToken(res.access_token))
    );
  }

  logout(): void {
    this.accessToken = null;
    console.log('[AuthService] Logout effettuato.');
  }

  saveToken(token: string): void {
    this.accessToken = token;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }
}
