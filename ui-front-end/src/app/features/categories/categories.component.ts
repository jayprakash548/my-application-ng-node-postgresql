import { Component } from '@angular/core';

@Component({
    selector: 'app-categories',
    standalone: true,
    template: `
    <div class="categories-container">
      <h1>Categories</h1>
      <p>Manage expense categories.</p>
    </div>
  `,
    styles: [`
    .categories-container {
      padding: 2rem;
    }
  `]
})
export class CategoriesComponent { }
