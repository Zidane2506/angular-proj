import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: 'login.html'
})
export class Login {
  apiUrl = 'https://localhost:7239/api/Authentication';
  token: string | null = null;

  loginData = {
    userName: '',
    password: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  login() {
    this.http.post<{
      isSuccess: boolean;
      token: string;
      message: string;
      user: {
        displayName: string;
        userName: string;
        email: string;
      }
    }>(`${this.apiUrl}/login`, this.loginData)
    .subscribe({
      next: res => {
        if (res.isSuccess) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('user', JSON.stringify(res.user));
          this.router.navigate(['/']);
        } else {
          alert(res.message);
        }
      },
      error: err => alert('Login failed: ' + (err.error?.message || 'unknwon error'))
    });
  }
}
