import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../../app/interfaces/user';
import { AuthService } from '../../app/services/auth.service';
import { ApiService } from '../../app/services/api.service';
import { MessageService } from '../../app/services/message';

@Component({
  imports: [FormsModule],
  selector: 'app-profile',
  styleUrl: './profile.scss',
  templateUrl: './profile.html',
})
export class Profile {
  user: Partial<User> | null;
  isEditing = false;
  isSaving = false;
  isDeleting = false;
  nameDraft = '';
  emailDraft = '';

  constructor(
    private authService: AuthService,
    private apiService: ApiService,
    private messageService: MessageService,
    private router: Router
  ) {
    this.user = this.authService.loggedUser();
  }

  editProfile() {
    if (!this.user) return;

    this.nameDraft = this.user.name ?? '';
    this.emailDraft = this.user.email ?? '';
    this.isEditing = true;
  }

  cancelEdit() {
    this.isEditing = false;
  }

  saveProfile() {
    const name = this.nameDraft.trim();
    const email = this.emailDraft.trim();

    if (!name || !email) {
      this.messageService.show('error', 'Hiányzó adat', 'Add meg a nevedet és az e-mail-címedet.', 'bi-exclamation-circle');
      return;
    }

    this.isSaving = true;
    this.apiService.updateProfile({ name, email }).subscribe({
      next: (response) => {
        this.authService.refreshToken(response.token);
        this.user = response.user;
        this.isEditing = false;
        this.isSaving = false;
        this.messageService.show('success', 'Sikeres módosítás', 'A profiladataid frissültek.', 'bi-check-circle');
      },
      error: (error) => {
        this.isSaving = false;
        const detail = error.error?.error;
        this.messageService.show('error', 'Nem sikerült módosítani a profilt', detail || 'Kérlek próbáld újra.', 'bi-exclamation-circle');
      }
    });
  }

  deleteProfile() {
    const confirmed = window.confirm('Biztosan törlöd a profilodat? A profilhoz tartozó feladatok is törlődnek, és ez nem vonható vissza.');
    if (!confirmed) return;

    this.isDeleting = true;
    this.apiService.deleteProfile().subscribe({
      next: () => {
        this.authService.logout();
        this.messageService.show('success', 'Profil törölve', 'A profilod és a hozzá tartozó feladatok törlődtek.', 'bi-check-circle');
        this.router.navigate(['/home']);
      },
      error: (error) => {
        this.isDeleting = false;
        const detail = error.error?.error;
        this.messageService.show('error', 'Nem sikerült törölni a profilt', detail || 'Kérlek próbáld újra.', 'bi-exclamation-circle');
      }
    });
  }
}
