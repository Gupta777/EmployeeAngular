
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Employee, CreateEmployee } from './models/employee';
import { EmployeeService } from './services/employee.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent implements OnInit {

  employees: Employee[] = [];

  employee: CreateEmployee = {
    name: '',
    email: '',
    department: '',
    salary: 10000
  };

  editingId: number | null = null;
  searchDepartment = '';

  constructor(private employeeService: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
  console.log('Calling Employee GET API...');

  this.employeeService.getEmployees().subscribe({
    next: (data: Employee[]) => {
      console.log('API SUCCESS:', data);
      this.employees = data;
    },
    error: (err) => {
      console.error('API FAILED:', err);
      console.error('Status:', err.status);
      console.error('Error details:', err.error);
      console.error('Message:', err.message);
    }
  });
}

  saveEmployee(): void {

    if (this.editingId === null) {

      this.employeeService.addEmployee(this.employee).subscribe({
        next: () => {
          alert('Employee added successfully!');
          this.resetForm();
          this.loadEmployees();
        },
        error: (err) => alert(err.error || 'Error adding employee')
      });

    } else {

      const updatedEmployee: Employee = {
        ...this.employee,
        id: this.editingId
      };

      this.employeeService.updateEmployee(
        this.editingId,
        updatedEmployee
      ).subscribe({
        next: () => {
          alert('Employee updated successfully!');
          this.resetForm();
          this.loadEmployees();
        },
        error: (err) => alert(err.error || 'Error updating employee')
      });
    }
  }

  editEmployee(emp: Employee): void {
    this.editingId = emp.id;

    this.employee = {
      name: emp.name,
      email: emp.email,
      department: emp.department,
      salary: emp.salary
    };
  }

  deleteEmployee(id: number): void {

    if (confirm('Are you sure you want to delete this employee?')) {

      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          alert('Employee deleted successfully!');
          this.loadEmployees();
        },
        error: (err) => alert('Error deleting employee')
      });
    }
  }

  search(): void {

    if (!this.searchDepartment.trim()) {
      this.loadEmployees();
      return;
    }

    this.employeeService.searchEmployees(
      this.searchDepartment.trim()
    ).subscribe({
      next: (data) => this.employees = data,
      error: (err) => console.error('Search error', err)
    });
  }

  resetForm(): void {
    this.employee = {
      name: '',
      email: '',
      department: '',
      salary: 10000
    };

    this.editingId = null;
  }
}
