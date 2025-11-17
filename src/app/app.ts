import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Homepage } from "./page/homepage/homepage";
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./component/navbar/navbar";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, RouterOutlet, Navbar],
  templateUrl: `app.html`,
  styleUrls: [`app.css`],
})
export class App {}
