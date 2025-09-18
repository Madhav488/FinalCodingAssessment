import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { EmployeeService } from './employee.service';
import { Employee } from '../models/employee.model';

describe('EmployeeService', () => {
  let service: EmployeeService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule], // <-- Import here, not in providers
    });

    service = TestBed.inject(EmployeeService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should GET all employees', () => {
    const mockEmployees: Employee[] = [
      { id: 1, name: 'A', address: 'X', salary: 1000 },
    ];

    service.getAll().subscribe(res => {
      expect(res.length).toBe(1);
      expect(res).toEqual(mockEmployees);
    });

    const req = httpMock.expectOne(service['baseUrl']);
    expect(req.request.method).toBe('GET');
    req.flush(mockEmployees); // mock response
  });

  it('should POST a new employee', () => {
  // Input object (id can be 0 or undefined because the server assigns it)
  const newEmp: Employee = { id: 0, name: 'B', address: 'Y', salary: 2000 };

  // Mock response returned from backend
  const returnedEmp: Employee = { id: 2, name: 'B', address: 'Y', salary: 2000 };

  service.add(newEmp).subscribe(res => {
    expect(res.id).toBe(2);        // id assigned by "server"
    expect(res.name).toBe('B');
    expect(res.address).toBe('Y');
    expect(res.salary).toBe(2000);
  });

  // Expect a POST request
  const req = httpMock.expectOne(service['baseUrl']);
  expect(req.request.method).toBe('POST');

  // Flush the mock response (id = 2)
  req.flush(returnedEmp);
});
});
