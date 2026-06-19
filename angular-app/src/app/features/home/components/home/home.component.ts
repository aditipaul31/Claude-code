import { Component } from '@angular/core';
import { AuthService, User } from '../../../../core/services/auth.service';

interface StatCard {
  label: string;
  value: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: false
})
export class HomeComponent {
  stats: StatCard[] = [
    { label: 'Total Projects', value: '12', icon: 'folder', color: '#6c63ff' },
    { label: 'Tasks Done', value: '48', icon: 'check_circle', color: '#48cfad' },
    { label: 'Team Members', value: '7', icon: 'group', color: '#f7971e' },
    { label: 'Active Sessions', value: '3', icon: 'speed', color: '#e96c75' }
  ];

  recentActivity = [
    { action: 'Logged in successfully', time: 'Just now', icon: 'login' },
    { action: 'Profile updated', time: '2 hours ago', icon: 'edit' },
    { action: 'New project created', time: 'Yesterday', icon: 'add_circle' },
    { action: 'Task completed', time: '2 days ago', icon: 'task_alt' }
  ];

  constructor(public authService: AuthService) {}

  get user(): User | null {
    return this.authService.currentUser;
  }

  get greeting(): string {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  }
}
