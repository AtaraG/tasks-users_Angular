import { Component, output } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, FormArray, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css',
})
export class AddUser {
categories = ['עבודה', 'לימודים', 'בית', 'פנאי'];
userForm = new FormGroup({
 
  fullName: new FormGroup({
    firstName: new FormControl('', { validators: [Validators.required, Validators.maxLength(18)] }),
    lastName: new FormControl('', { validators: [Validators.required, Validators.maxLength(18)] }),
  }),
  email: new FormControl('', { validators: [Validators.required, Validators.email] }),

  passwords: new FormGroup({
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', [Validators.required]),
  }, { validators: this.passwordMatch }) ,// הוספת הוולידטור לקבוצה

  Categories: new FormArray(this.categories.map(()=> new FormControl(false)))
});

passwordMatch(group: AbstractControl) {
  const p = group.get('password')?.value;
  const c = group.get('confirmPassword')?.value;
  return p === c ? null : {Mismatch: true };
}

 close = output<void>();
 addUser = output<any>(); 

  onSubmit() {
    this.addUser.emit(this.userForm.value); 
    console.log("send:", this.userForm.value);
  }

  onCancel() {
    this.close.emit();
  }
}