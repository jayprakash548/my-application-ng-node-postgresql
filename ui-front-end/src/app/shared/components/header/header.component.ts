import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
    label: string;
    route: string;
    icon?: string;
}

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [RouterLink, RouterLinkActive],
    templateUrl: './header.component.html',
    styleUrl: './header.component.scss'
})
export class HeaderComponent {
    navItems = signal<NavItem[]>([
        { label: 'Home', route: '/home', icon: 'pi-home' },
        { label: 'Add Expense', route: '/expenses/add', icon: 'pi-plus-circle' },
        { label: 'Expenses History', route: '/expenses/history', icon: 'pi-history' },
        { label: 'Reports / Analytics', route: '/reports', icon: 'pi-chart-bar' },
        { label: 'Categories', route: '/categories', icon: 'pi-folder' },
        { label: 'Profile / Settings', route: '/profile', icon: 'pi-cog' }
    ]);
}
