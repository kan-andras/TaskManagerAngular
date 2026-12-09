import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TaskItem } from '../../app/interfaces/tasks';
import { Router } from '@angular/router';
import { ApiService } from '../../app/services/api.service';

//Moment import
import moment from 'moment';

@Component({
  imports: [ CommonModule, FormsModule, RouterModule ],
  selector: 'app-taskslist',
  styleUrl: './taskslist.scss',
  templateUrl: './taskslist.html',
})
export class Taskslist {

  constructor(
    private router: Router,
    private apiService: ApiService
  ) {}

  @Input() tasks: TaskItem[] = [];
  moment = moment;
  editingTask: TaskItem | null = null;
  editForm = {
    title: '',
    description: '',
    deadline: '',
    completed: false,
  };

  @Output() taskAdded = new EventEmitter<TaskItem>();
  @Output() taskUpdated = new EventEmitter<TaskItem>();
  @Output() taskDeleted = new EventEmitter<TaskItem>();

  addTask(){
    this.taskAdded.emit();
  }

  editTask(task: TaskItem){
    this.editingTask = task;
    this.editForm = {
      title: task.title,
      description: task.description || '',
      deadline: task.deadline ? moment(task.deadline).format('YYYY-MM-DD') : '',
      completed: task.completed,
    };
  }

  saveTask(){
    if (!this.editingTask || !this.editForm.title.trim()) {
      return;
    }

    this.taskUpdated.emit({
      ...this.editingTask,
      title: this.editForm.title.trim(),
      description: this.editForm.description.trim(),
      deadline: this.editForm.deadline,
      completed: this.editForm.completed,
    });
    this.cancelEdit();
  }

  cancelEdit(){
    this.editingTask = null;
  }

  deleteTask(task: TaskItem){
    this.taskDeleted.emit(task);
  }
}

