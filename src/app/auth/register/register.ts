import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: 'register.html'
})
export class Register {
apiUrl = 'https://localhost:7239/api/Authentication';

registerData = {
    userName: '',
    email: '',
    password: ''
  };

  constructor(private http: HttpClient) {}

  register() {
    this.http.post(`${this.apiUrl}/register`, this.registerData)
    .subscribe({
      next: () => alert('Register success!'),
      error: err => alert('Register failed: ' + JSON.stringify(err.error))
    });
  }
}
