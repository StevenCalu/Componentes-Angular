import { Component,Input,Output,EventEmitter} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-app-input',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './app-input.html',
  styleUrl: './app-input.scss',
})
export class AppInput {

    @Input() textValue: string = '';
    @Output() textValueChange = new EventEmitter<string>();

    onInputChange(value: string) {
    this.textValue = value;
    this.textValueChange.emit(value);
  }


}
