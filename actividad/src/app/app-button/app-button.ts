import { Component , Output, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-app-button',
  imports: [],
  templateUrl: './app-button.html',
  styleUrl: './app-button.scss',
})
export class AppButton {
 @Output() buttonClicked = new EventEmitter<void>();

  sendText() {
    this.buttonClicked.emit();
  }
}
