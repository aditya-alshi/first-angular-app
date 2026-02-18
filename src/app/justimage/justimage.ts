import { Component, EventEmitter, input, Input, Output, signal } from '@angular/core';

@Component({
  selector: 'app-justimage',
  imports: [],
  templateUrl: './justimage.html',
  styleUrl: './justimage.css',
})
export class Justimage {
  // @Input({required:true}) myImage!:
  // @Input
  myImage = input.required<{
    avatar:string,
    id: string,
    name: string
  }| undefined>()
  @Output() clickImage = new EventEmitter()

  get theImage(){
    return "users/" + this.myImage()?.avatar
  }

  nothing(){
    this.clickImage.emit(this.myImage()?.id)
  }



}
