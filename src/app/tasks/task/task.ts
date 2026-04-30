import { Component, input, output } from '@angular/core';
import { task1 } from './task.model';


@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {

  myTask=input.required<task1>();

  complete = output<string>(); 

  onCompleteTask() {
    // שליחת ה-ID של המשימה הנוכחית החוצה
    this.complete.emit(this.myTask().id);
  }
}
