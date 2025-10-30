import { Component } from '@angular/core';
import { LoginPageService } from '../../../api/login-page/logign-page.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
   phonenumber = '';
  password = '';
  gender = '';

  constructor(private loginService: LoginPageService) {}

  register() {
    this.loginService.register(this.phonenumber, this.password, this.gender)
      .subscribe({
        next: (res) => {
          console.log('✅ Registered successfully:', res);
          localStorage.setItem('token', res.token);
        },
        error: (err) => {
          console.error('❌ Registration failed:', err);
        }
      });
  }
}
