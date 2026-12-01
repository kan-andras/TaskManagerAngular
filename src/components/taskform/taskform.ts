import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MessageService } from '../../app/services/message';
import { ApiService } from '../../app/services/api.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  imports: [RouterModule, FormsModule],
  selector: 'app-taskform',
  styleUrl: './taskform.scss',
  templateUrl: './taskform.html',
})
export class Taskform {

  newTask = {
    title: '',
    description: '',
    deadline: '',
    completed: false,
  };

  constructor(
    private router: Router,
    private apiService: ApiService,
    private messageService: MessageService
  ) {}

  addTask() {
    const title = this.newTask.title.trim();
    if (!title) {
      this.messageService.show('error', 'Hiányzó adat', 'A feladat címe kötelező.', 'bi-exclamation-circle');
      return;
    }

    this.apiService.insert('tasks',- {
      title,
      description: this.newTask.description.trim() || null,
      deadline: this.newTask.deadline || null,
      completed: this.newTask.completed,
    }).subscribe({
      next: () => {
        this.messageService.show('success', 'Sikeres feladat hozzáadás', 'A feladat sikeresen hozzáadásra került.', 'bi-check-circle');
        this.router.navigate(['/tasks']);
      },
      error: (error) => {
        const detail = error.error?.error;
        this.messageService.show('error', 'Hiba a feladat hozzáadása során', detail || 'A feladat hozzáadása sikertelen volt. Kérlek próbáld újra.', 'bi-exclamation-circle');
      }
    });
  }
}
