import { Component } from '@angular/core';
import { MessageService } from '../../app/services/message';
import { ApiService } from '../../app/services/api.service';
import { Router } from '@angular/router';
import { OnInit } from '@angular/core';
import { TaskItem } from '../../app/interfaces/tasks';
import { Taskslist } from '../taskslist/taskslist';
import { ChangeDetectorRef, inject } from '@angular/core';

@Component({
  imports: [Taskslist],
  selector: 'app-tasks',
  styleUrl: './tasks.scss',
  templateUrl: './tasks.html',
})
export class Tasks implements OnInit {

  constructor(
    private messageService: MessageService,
    private ApiService: ApiService,
    private router: Router
  ) {}

  private cdr = inject(ChangeDetectorRef);

  tasks: TaskItem[] = [];

  ngOnInit(): void 
  {
    this.ApiService.selectAll('tasks').subscribe({
      next: (response: any) => {
        // Handle the response data here
        this.tasks = response;
        this.cdr.detectChanges(); // Trigger change detection to update the view
      },
      error: (error) => {
        const detail = error.error?.error;
        this.messageService.show('error', 'Hiba a feladatok lekérése során', detail || 'A feladatok lekérése sikertelen volt. Kérlek próbáld újra.', 'bi-exclamation-circle');
      }
    });
  }

  addTask() {
    // Logic to add a new task
    this.router.navigate(['add-task']);
  }
  
  updateTask(task: TaskItem) {
    this.ApiService.update('tasks', task.ID, {
      title: task.title,
      description: task.description || null,
      deadline: task.deadline || null,
      completed: task.completed,
    }).subscribe({
      next: () => {
        this.tasks = this.tasks.map((currentTask) => currentTask.ID === task.ID ? task : currentTask);
        this.messageService.show('success', 'Sikeres módosítás', 'A feladat adatai frissültek.', 'bi-check-circle');
      },
      error: (error) => {
        const detail = error.error?.error;
        this.messageService.show('error', 'Hiba a feladat módosítása során', detail || 'A feladat módosítása sikertelen volt. Kérlek próbáld újra.', 'bi-exclamation-circle');
      }
    });
  }

  deleteTask(task: TaskItem) {
    this.ApiService.delete('tasks', task.ID).subscribe({
      next: () => {
        this.tasks = this.tasks.filter((currentTask) => currentTask.ID !== task.ID);
        this.messageService.show('success', 'Sikeres törlés', 'A feladat törlésre került.', 'bi-check-circle');
      },
      error: (error) => {
        const detail = error.error?.error;
        this.messageService.show('error', 'Hiba a feladat törlése során', detail || 'A feladat törlése sikertelen volt. Kérlek próbáld újra.', 'bi-exclamation-circle');
      }
    });
  }

}
