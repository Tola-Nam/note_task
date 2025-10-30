import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TokenStorageService {
  // Key used in localStorage
  private readonly TOKEN_KEY = 'auth-token';

  // ✅ Check if running in a browser (for SSR compatibility)
  private isBrowser(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  /**
   * Store the token (JWT or session token) in localStorage
   * @param token string token from Laravel
   */
  public storeToken(token: string): void {
    if (this.isBrowser()) {
      localStorage.setItem(this.TOKEN_KEY, token);
    }
  }

  /**
   * Retrieve the token
   * @returns string | null
   */
  public getToken(): string | null {
    if (this.isBrowser()) {
      return localStorage.getItem(this.TOKEN_KEY);
    }
    return null;
  }

  /**
   * Remove the token from storage
   */
  public removeToken(): void {
    if (this.isBrowser()) {
      localStorage.removeItem(this.TOKEN_KEY);
    }
  }

  /**
   * Check if user is logged in (token exists)
   */
  public isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
