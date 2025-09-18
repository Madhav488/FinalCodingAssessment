import { Component, OnInit } from '@angular/core';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee.service';
import { CommonModule } from '@angular/common';

@Component({
selector: 'app-employee-list',
 standalone: true,              
imports: [CommonModule], 
templateUrl: './employee-list.component.html'
})
export class EmployeeListComponent implements OnInit {
employees: Employee[] = [];
loading = false;


constructor(private svc: EmployeeService) { }


ngOnInit(): void {
this.load();
}


load() {
this.loading = true;
this.svc.getAll().subscribe({
next: res => { this.employees = res; this.loading = false; },
error: err => { console.error(err); this.loading = false; }
});
}
}