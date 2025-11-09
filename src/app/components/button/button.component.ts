// button.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {
  // @Input: Propiedades que recibe el componente (como props en React)
  @Input() label: string = '';
  @Input() variant: 'primary' | 'secondary' | 'danger' = 'primary';
  @Input() disabled: boolean = false;
  @Input() icon?: string;

  // @Output: Eventos que emite el componente
  @Output() clicked = new EventEmitter<void>();

  // Método para manejar el click
  handleClick(): void {
    if (!this.disabled) {
      this.clicked.emit();
    }
  }
}
