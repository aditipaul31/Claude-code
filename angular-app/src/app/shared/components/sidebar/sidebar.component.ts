import { Component, Input } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';

interface NavItem {
  label: string;
  route: string;
  icon: string;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  standalone: false
})
export class SidebarComponent {
  @Input() isOpen = true;

  navItems: NavItem[] = [
    { label: 'Home', route: '/home', icon: 'home' },
    { label: 'Dashboard', route: '/home/dashboard', icon: 'dashboard' },
    { label: 'Profile', route: '/home/profile', icon: 'person' },
    { label: 'Settings', route: '/home/settings', icon: 'settings' },
  ];

  constructor(public authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
}
