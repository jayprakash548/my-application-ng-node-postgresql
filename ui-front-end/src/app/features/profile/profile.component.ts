import { Component } from '@angular/core';

@Component({
    selector: 'app-profile',
    standalone: true,
    template: `
    <div class="profile-container">
      <h1>Profile & Settings</h1>
      <p>Manage your profile and application settings.</p>
    </div>
  `,
    styles: [`
    .profile-container {
      padding: 2rem;
    }
  `]
})
export class ProfileComponent { }
