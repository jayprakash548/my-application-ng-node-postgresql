import { Component } from '@angular/core';

@Component({
    selector: 'app-reports',
    standalone: true,
    template: `
    <div class="reports-container">
      <h1>Reports & Analytics</h1>
      <p>View detailed reports and analytics of your expenses.</p>
    </div>
  `,
    styles: [`
    .reports-container {
      padding: 2rem;
    }
  `]
})
export class ReportsComponent { }
