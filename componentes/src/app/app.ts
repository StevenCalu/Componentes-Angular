import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProgressBar } from './progress-bar/progress-bar';
import { Countdown } from './countdown/countdown';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-root',
  imports: [ ProgressBar,Countdown, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  counterProgress:number = 0;
  totalCountdown:number = 15;

  updateProgress($event:number){
    this.counterProgress =(this.totalCountdown - $event)/this.totalCountdown*100;
  }

  countdownFinished(){
    console.log("El conteo finalizo")
  }
}
