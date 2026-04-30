import { Component, signal } from '@angular/core';
import { Header } from './header/header';
import { Users } from './users/users';
import { users as fakeData } from './users/fake-data'; 
import { Tasks } from './tasks/tasks';
import { userobj } from './users/user.model'; 
import { AddUser } from './users/add-user/add-user';
@Component({
  selector: 'app-root',
  imports: [Header, Users, Tasks,AddUser],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-first-app');

 user_list = signal(fakeData);
  isAddingUser = signal(false); // סיגנל חדש לניהול התצוגה של הטופס
  selectedUser: any = null;

onFinalAddUser(formData: any) { 
  // 1. יצירת האובייקט החדש לפי המבנה של userobj
  const newUser: userobj = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2,9),
    name: `${formData.fullName.firstName} ${formData.fullName.lastName}`.trim(),
    imageUrl: 'img/A.png' 
  };
  // 2. עדכון המערך עם האובייקט החדש 
  this.user_list.update(allUsers => [...allUsers, newUser]);
  // 3. סגירת הטופס
  this.isAddingUser.set(false);
}

  selectUser(user: any) {
    this.selectedUser = user;
  }

    onStartAddUser() {
    this.isAddingUser.set(true);
  }

  onCloseAddUser() {
    this.isAddingUser.set(false);
  }

}
