import { Component } from '@angular/core';
import { EmployeeComponent } from './employee.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [EmployeeComponent],
  template: `
    <h1>Employee Management</h1>

    <button (click)="changeEmployee()">
      Change Employee
    </button>

    <button (click)="toggleEmployee()">
      Show / Hide Employee
    </button>

    @if (showEmployee) {
      <app-employee
        [employeeName]="employeeName">
      </app-employee>
    }
  `
})
export class AppComponent {

  employeeName = 'Rohith';
  showEmployee = true;

  changeEmployee(): void {
    this.employeeName = 'Varma';
  }

  toggleEmployee(): void {
    this.showEmployee = !this.showEmployee;
  }
}