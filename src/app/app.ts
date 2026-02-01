import { Component, signal } from '@angular/core';
import { HeaderComponent } from './header/header';
import { User } from './user/user';
import { DUMMY_USERS } from '../dummy-users';
import { Task } from './task/task';
@Component({
  selector: 'app-root',
  imports: [HeaderComponent, User, Task],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('first-angular-app');
  selectedUsers = DUMMY_USERS;
  selectedUserId = "u1"

  get selectedUser(){
    return this.selectedUsers.find( user => user.id === this.selectedUserId) ;
  }

  onSelectUser(id:string){
    this.selectedUserId = id
  }
}
