import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../shared/services/auth-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private authService = inject(AuthService);

  // Estado local
  isRegistering = signal(false);

  // Campos do formulário
  username = '';
  password = '';
  name = '';

  toggleMode() {
    this.isRegistering.update(v => !v);
  }

  onSubmit() {

    if (this.isRegistering()) {

      const success = this.authService.register({
        username: this.username,
        password: this.password,
        name: this.name
      });

      if (success) {
        alert('Usuário cadastrado com sucesso!');
        this.toggleMode();
      } else {
        alert('Usuário já existe!');
      }

    } else {

      const success = this.authService.login(this.username, this.password);

      if (!success) {
        alert('Login inválido!');
      }

    }
  }
}
