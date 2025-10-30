import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TokenStorageService } from '../../tokens/token-storage';
import { AuthService } from '../../../api/auth/login-page.service';
import { Route } from '@angular/router';
import Swal from 'sweetalert2';
import { LoginPageService } from '../../../api/login-page/logign-page.service';
// import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
// import { faEye, faEyeSlash, faXmark } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  constructor(){
    
  }

}
