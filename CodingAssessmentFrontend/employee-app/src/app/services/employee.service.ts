import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee.model';


@Injectable({ providedIn: 'root' })
export class EmployeeService {
private baseUrl = 'https://localhost:7182/api/employee'; // adjust port if needed


constructor(private http: HttpClient) {}


getAll(): Observable<Employee[]> {
return this.http.get<Employee[]>(this.baseUrl);
}


add(emp: Employee): Observable<Employee> {
return this.http.post<Employee>(this.baseUrl, emp);
}
}