import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeListComponent } from './components/employee-list/employee-list.component';
import { EmployeeAddComponent } from './components/employee-add/employee-add.component';

@Component({
  selector: 'app-root',
  standalone: true,           // Important! This makes it a standalone component
  imports: [FormsModule, EmployeeListComponent, EmployeeAddComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']    // fix typo: styleUrl -> styleUrls
})
export class App {
  protected readonly title = signal('employee-app');
}
