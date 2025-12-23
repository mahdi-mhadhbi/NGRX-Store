import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/service/AuthService';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports:[FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    if (this.email.trim()) {
      this.authService.login(this.email);
      this.router.navigate(['/taches']);
    }
  }
}
