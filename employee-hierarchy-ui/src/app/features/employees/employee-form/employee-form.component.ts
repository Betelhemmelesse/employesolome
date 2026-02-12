import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../../core/services/employee.service';
import { Employee } from '../../../core/models/employee.model';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './employee-form.component.html',
})
export class EmployeeFormComponent implements OnInit {
  isEditMode = false;
  employeeId: number | null = null;
  form: Partial<Employee> = {
    name: '',
    description: '',
    parentId: null,
  };
  employees: Employee[] = [];
  availableParents: Employee[] = [];
  isLoading = false;
  isSaving = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.employeeId = +idParam;
    }

    this.loadData();
  }

  private loadData(): void {
    this.isLoading = true;

    this.employeeService.getAll().subscribe({
      next: (employees) => {
        this.employees = employees;
        this.availableParents = this.isEditMode
          ? employees.filter((e) => e.id !== this.employeeId)
          : employees;

        if (this.isEditMode && this.employeeId) {
          this.employeeService.getById(this.employeeId).subscribe({
            next: (emp) => {
              this.form = { ...emp };
              this.isLoading = false;
            },
            error: () => {
              this.errorMessage = 'Employee not found.';
              this.isLoading = false;
            },
          });
        } else {
          this.isLoading = false;
        }
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  onSubmit(): void {
    if (!this.form.name || this.form.name.trim().length === 0) {
      this.errorMessage = 'Employee name is required.';
      return;
    }

    this.isSaving = true;
    this.errorMessage = '';

    const payload: Partial<Employee> = {
      name: this.form.name.trim(),
      description: this.form.description?.trim() || undefined,
      parentId: this.form.parentId || null,
    };

    if (this.isEditMode && this.employeeId) {
      const updatePayload: Employee = {
        id: this.employeeId,
        name: payload.name!,
        description: payload.description,
        parentId: payload.parentId,
      };

      this.employeeService.update(this.employeeId, updatePayload).subscribe({
        next: () => {
          this.router.navigate(['/employees', this.employeeId]);
        },
        error: (err) => {
          this.isSaving = false;
          this.errorMessage =
            err.error?.message || 'Failed to update employee.';
        },
      });
    } else {
      this.employeeService.create(payload).subscribe({
        next: (created) => {
          this.router.navigate(['/employees', created.id]);
        },
        error: (err) => {
          this.isSaving = false;
          this.errorMessage =
            err.error?.message || 'Failed to create employee.';
        },
      });
    }
  }
}
