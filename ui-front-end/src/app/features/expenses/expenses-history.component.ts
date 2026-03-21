import { Component } from '@angular/core';

@Component({
    selector: 'app-expenses-history',
    standalone: true,
    template: `
    <div class="expenses-history-container">
      <h1>Expenses History</h1>
      <p>View all your past expenses.</p>
    </div>
  `,
    styles: [`
    .expenses-history-container {
      padding: 2rem;
    }
  `]
})
export class ExpensesHistoryComponent { }
