import { Component,EventEmitter,Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-countdown',
  imports: [],
  templateUrl: './countdown.html',
  styleUrl: './countdown.scss',
})
export class Countdown implements OnInit,OnDestroy ,OnChanges {
  ngOnChanges(changes: SimpleChanges): void {
    console.log("Valor de init cambio a: ",changes['init'].currentValue);
    this.startCountdown();
  }
  ngOnDestroy(): void {
    this.clearTimeOutRef
  }

  @Input() init:number = 0;

  @Output() onDecrease = new EventEmitter <number>();
  @Output() onComplete = new EventEmitter<void>();

  public counter:number= 0;

  private countdownTimerRef:any = null ;

  ngOnInit(): void {
    this.startCountdown();
  } 
startCountdown(){
  if(this.init && this.init > 0){
    this.clearTimeOutRef();
    this.counter =this.init;
  this.doCountdown();
  }
}

doCountdown(){
  this.countdownTimerRef = setTimeout(()=> {
    this.counter = this.counter - 1 ;
    this.processCountdown();
  }, 1000);
}

private clearTimeOutRef(){
  if(this.countdownTimerRef){
    clearTimeout(this.countdownTimerRef);
    this.countdownTimerRef = null ;
  }
}

processCountdown(){
  this.onDecrease.emit(this.counter);
  console.log("La cuenva va en : ",this.counter);

  if(this.counter == 0){
    this.onComplete.emit();
    console.log("Fin del conteo");
  }else{
    this.doCountdown();
  }
}
}
