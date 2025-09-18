import { Component } from '@angular/core';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { FormsModule } from '@angular/forms';

@Component({
selector: 'app-employee-add',
standalone: true,               
  imports: [FormsModule],
templateUrl: './employee-add.component.html'
})
export class EmployeeAddComponent {
model: Employee = { name: '', address: '', salary: 0 };
saving = false;


constructor(private svc: EmployeeService) {}


onSubmit() {
this.saving = true;
this.svc.add(this.model).subscribe({
next: res => { console.log('Added', res); this.saving = false; this.reset(); },
error: err => { console.error(err); this.saving = false; }
});
}


reset() { this.model = { name: '', address: '', salary: 0 }; }
}