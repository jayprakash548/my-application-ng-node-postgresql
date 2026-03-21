import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';
import { HomeComponent } from './features/home/home.component';
import { AddExpenseComponent } from './features/expenses/add-expense.component';
import { ExpensesHistoryComponent } from './features/expenses/expenses-history.component';
import { ReportsComponent } from './features/reports/reports.component';
import { CategoriesComponent } from './features/categories/categories.component';
import { ProfileComponent } from './features/profile/profile.component';

export const routes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            { path: '', redirectTo: '/home', pathMatch: 'full' },
            { path: 'home', component: HomeComponent },
            {
                path: 'expenses', children: [
                    { path: 'add', component: AddExpenseComponent },
                    { path: 'history', component: ExpensesHistoryComponent }
                ]
            },
            { path: 'reports', component: ReportsComponent },
            { path: 'categories', component: CategoriesComponent },
            { path: 'profile', component: ProfileComponent }
        ]
    }
];
