import { Component, signal } from '@angular/core';
import { HeaderComponent } from './header/header';
import { User } from './user/user';
import { DUMMY_USERS } from '../dummy-users';
import { Task } from './task/task';
import { Justimage } from './justimage/justimage';



@Component({
  selector: 'app-root',
  imports: [HeaderComponent, User, Task, Justimage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('first-angular-app');
  selectedUsers = DUMMY_USERS;
  selectedUserId?:string

  get selectedUser(){
    return this.selectedUsers.find( user => user.id === this.selectedUserId) ;
  }

  onSelectUser(id:string){
    this.selectedUserId = id
  }

  onImageclick(id:string){
    console.log(id)
  }
}
