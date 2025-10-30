import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.dev';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AuthService } from '../auth/login-page.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginPageService {
  private API = environment.api_url + 'auth';

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private router: Router
  ) {}

  // Helper: headers with optional token
  private getHttpOptions(withToken: boolean = false) {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    if (withToken) {
      const token = this.authService.token;
      if (token) {
        headers = headers.set('Authorization', `Bearer ${token}`);
      }
    }

    return { headers };
  }

    public register(phonenumber: string, password: string, gender?: string): Observable<{ token: string, user: any }> {
    return this.http.post<{ token: string, user: any }>(
      `${this.API}/register`,
      { phonenumber, password, gender },
      this.getHttpOptions()
    );
  }

  // ✅ Laravel login
  public login(email: string, password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(
      `${this.API}/login`,
      { email, password },
      this.getHttpOptions()
    );
  }

  // ✅ Laravel logout
  public logout() {
    this.authService.clearToken();
    this.router.navigate(['/login']); // redirect to login page
  }

  // ✅ Get authenticated user profile
  public getProfile(): Observable<any> {
    return this.http.get(`${environment.api_url}/user`, this.getHttpOptions(true));
  }
}
