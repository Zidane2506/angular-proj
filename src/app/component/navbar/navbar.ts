import { Component, OnInit } from '@angular/core';
import { CommonModule, NgIf, NgClass } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, NgIf, NgClass],
  templateUrl: 'navbar.html',
})
export class Navbar implements OnInit {
  isLoggedIn = false;
  displayName: string | null = null;
  isDashboard = false;
  isAuthentication = false;

  constructor(private router: Router) {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.isDashboard = event.urlAfterRedirects.includes('/dashboard');
        this.isAuthentication =
          event.urlAfterRedirects.includes('/login') ||
          event.urlAfterRedirects.includes('/register');

          this.checkUser();
      });
  }

  ngOnInit() {
    this.checkUser();

    const currentUrl = this.router.url;

    this.isDashboard = currentUrl.includes('/dashboard');
    this.isAuthentication = currentUrl.includes('/login') || currentUrl.includes('/register');
  }

  checkUser() {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      const user = JSON.parse(userData);
      this.isLoggedIn = true;
      this.displayName = user.displayName || user.userName || 'User';
    } else {
      this.isLoggedIn = false;
      this.displayName = null;
    }
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.isLoggedIn = false;
    this.displayName = null;
    this.router.navigate(['/']);
  }
}
