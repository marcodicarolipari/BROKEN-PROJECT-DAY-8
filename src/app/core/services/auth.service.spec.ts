import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  it('conserva il token solo in memoria e lo cancella al logout', () => {
    localStorage.setItem('access_token', 'vecchio-token');
    TestBed.configureTestingModule({ providers: [provideHttpClient()] });
    const auth = TestBed.inject(AuthService);

    expect(localStorage.getItem('access_token')).toBeNull();
    expect(auth.isAuthenticated()).toBeFalse();

    auth.login('demo', 'demo').subscribe((response) => {
      expect(auth.getAccessToken()).toBe(response.access_token);
    });
    expect(auth.isAuthenticated()).toBeTrue();
    expect(localStorage.getItem('access_token')).toBeNull();

    auth.logout();
    expect(auth.getAccessToken()).toBeNull();
    expect(auth.isAuthenticated()).toBeFalse();
  });
});
