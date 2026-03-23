import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
   value = 0;
   saveMe() {
      this.value++;
   }
   notSave() {
    if(this.value > 0)
      this.value--; 
   }
}
