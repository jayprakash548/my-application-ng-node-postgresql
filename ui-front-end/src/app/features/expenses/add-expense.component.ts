import { Component } from '@angular/core';

@Component({
    selector: 'app-add-expense',
    standalone: true,
    template: `
    <div class="add-expense-container">
      <h1>Add Expense</h1>
      <p>Create a new expense entry.</p>
    </div>
  `,
    styles: [`
    .add-expense-container {
      padding: 2rem;
    }
  `]
})
export class AddExpenseComponent { }
