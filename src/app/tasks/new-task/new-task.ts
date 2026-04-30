import { Component, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { newtask } from './new-task.model';
@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {

  // אאוטפוטים כדי להודיע לאבא מה קרה בטופס
  close = output<void>(); // לחיצה על ביטול
  add = output<newtask>();// שמירת נתוני הטופס
  
  enteredTitle = '';
  enteredSummary = '';
  enteredDate = '';

  onCancel() {
    this.close.emit();
  }

  onSubmit(form: NgForm) {
    if (form.valid) {
      // 3. שליחת האובייקט לפי המבנה של newtask
      this.add.emit({
        title: this.enteredTitle,
        summary: this.enteredSummary,
        dueDate: this.enteredDate 
      });
      
      this.onCancel();
    }
  }

}
