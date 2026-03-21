import { Component } from '@angular/core';

@Component({
    selector: 'app-home',
    standalone: true,
    template: `
    <div class="home-container">
      <h1>Welcome to Expense Tracker</h1>
      <p>Manage and track your expenses efficiently.</p>
    </div>
  `,
    styles: [`
    .home-container {
      text-align: center;
      padding: 2rem;
    }
  `]
})
export class HomeComponent { }
