import { Component, computed, EventEmitter, Input, input, Output } from '@angular/core';
import { DUMMY_USERS } from '../../dummy-users';
import { UserShape } from './user.model';
@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})

export class User {
  @Input({required:true}) user! : UserShape
  @Input({required: true}) selected !: boolean;
  @Output() select = new EventEmitter()


  // avatar = input.required<string>()
  // name = input.required<string>()
  // imagePath = computed(() => 'users/' + this.avatar())

  get imagePath(){
    return 'users/' + this.user.avatar
  }

  onSelectUser(){
    this.select.emit(this.user.id)
  }
}
