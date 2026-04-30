import { Component, computed, input, Input, signal } from '@angular/core';
import {taskArr} from './fake-tasks'
import { Task } from './task/task';
import { NewTask } from './new-task/new-task';
import { newtask } from './new-task/new-task.model';


@Component({
  selector: 'app-tasks',
  imports: [Task,NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {

  taskData=signal(taskArr);

  userName = input<string>('אורח');
  userId = input.required<string>(); 
  // משתנה שקובע האם להציג את הטופס
  isAddingTask = signal(false);

  // המשתנה שמסנן את המשימות של המשתמש הנבחר
  // ה-computed ירוץ מחדש בכל פעם שה-userId() ישתנה
  selectedUserTasks = computed(() => {
    return this.taskData().filter(task => task.userId === this.userId());
  });

onRemoveTask(id: string) {  
  this.taskData.update(oldTasks => oldTasks.filter(t => t.id !== id));
}
 
// פונקציות לשינוי מצב הטופס
  onStartAddTask() {
    this.isAddingTask.set(true);
  }
  onCloseAddTask() {
    this.isAddingTask.set(false);
  }

  onAddTask(data: newtask) {
    const newTask = {
      ...data,                        
    id: (this.taskData().length + 1).toString(),
    userId: this.userId()           
    };

    // עדכון ה-Signal - הוספת המשימה החדשה להתחלה
    this.taskData.update((oldTasks) => [newTask, ...oldTasks]);

    // סגירת הטופס
    this.onCloseAddTask();
  }

  


}
