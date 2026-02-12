import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  @Output() menuToggle = new EventEmitter<void>();

  constructor(public authService: AuthService) {}

  get username(): string {
    return this.authService.getUsername();
  }

  logout(): void {
    this.authService.logout();
  }

  onMenuToggle(): void {
    this.menuToggle.emit();
  }
}
