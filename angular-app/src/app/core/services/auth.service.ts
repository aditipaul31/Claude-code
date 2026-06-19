import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor(private router: Router) {
    const stored = localStorage.getItem('current_user');
    if (stored) {
      this.currentUserSubject.next(JSON.parse(stored));
    }
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  get isLoggedIn(): boolean {
    return !!this.currentUserSubject.value;
  }

  register(data: RegisterData): { success: boolean; message: string } {
    const users: (User & { password: string })[] = JSON.parse(localStorage.getItem('users') || '[]');
    const exists = users.find(u => u.email === data.email);
    if (exists) {
      return { success: false, message: 'Email already registered.' };
    }
    const newUser = { id: Date.now().toString(), name: data.name, email: data.email, password: data.password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    return { success: true, message: 'Registration successful! Please login.' };
  }

  login(email: string, password: string): { success: boolean; message: string } {
    const users: (User & { password: string })[] = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, message: 'Invalid email or password.' };
    }
    const { password: _, ...userWithoutPassword } = user;
    this.currentUserSubject.next(userWithoutPassword);
    localStorage.setItem('current_user', JSON.stringify(userWithoutPassword));
    return { success: true, message: 'Login successful!' };
  }

  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('current_user');
    this.router.navigate(['/auth/login']);
  }
}
