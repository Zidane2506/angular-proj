import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';


@Component({
  selector: 'app-homepage',
  imports: [RouterLink, NgIf],
  templateUrl: `homepage.html`
})
export class Homepage {
  isLoggedIn = false;

  ngOnInit() {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user)
    {
      this.isLoggedIn = true;
    }
  }
}
