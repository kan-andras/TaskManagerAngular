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

  @Output() taskAdded = new EventEmitter<TaskItem>();
  @Output() taskUpdated = new EventEmitter<TaskItem>();
  @Output() taskDeleted = new EventEmitter<TaskItem>();

  addTask(){
    this.taskAdded.emit();
  }

  editTask(task: TaskItem){
    this.taskUpdated.emit(task);
  }

  deleteTask(task: TaskItem){
    this.taskDeleted.emit(task);
  }
}

