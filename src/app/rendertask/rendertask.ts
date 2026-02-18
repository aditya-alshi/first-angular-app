import { Component, EventEmitter, Input, Output } from '@angular/core';
import { renderTask } from './rendertask.model';

@Component({
  selector: 'app-rendertask',
  imports: [],
  templateUrl: './rendertask.html',
  styleUrl: './rendertask.css',
})
export class Rendertask {
  @Input({required: true}) renderTask !:renderTask;
  @Output() complete = new EventEmitter();


  onCompleteTask(){
    this.complete.emit(this.renderTask.id)
  }
}
