import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Student, StudentService } from './student.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private service = inject(StudentService);
  private fb = inject(FormBuilder);
  students: Student[] = [];
  loading = false;
  error = '';
  success = '';
  search = '';
  editingId: string | null = null;
  showForm = false;

  form = this.fb.group({
    studentId: ['', [Validators.required, Validators.minLength(3)]],
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    department: ['Information Technology', Validators.required],
    year: [1, [Validators.required, Validators.min(1), Validators.max(5)]],
    status: ['Active', Validators.required]
  });

  ngOnInit(): void { this.loadStudents(); }

  loadStudents(): void {
    this.loading = true;
    this.service.getStudents(this.search).subscribe({
      next: data => { this.students = data; this.loading = false; },
      error: err => {
        this.error = err.error?.message || 'Unable to load students. Check your API and MongoDB connection.';
        this.loading = false;
      }
    });
  }

  openAdd(): void {
    this.editingId = null;
    this.form.reset({ studentId: '', name: '', email: '', phone: '', department: 'Information Technology', year: 1, status: 'Active' });
    this.error = ''; this.success = ''; this.showForm = true;
  }

  edit(student: Student): void {
    this.editingId = student._id || null;
    this.form.patchValue(student);
    this.error = ''; this.success = ''; this.showForm = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  closeForm(): void { this.showForm = false; this.editingId = null; }

  save(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const value = this.form.getRawValue() as Student;
    const request = this.editingId
      ? this.service.updateStudent(this.editingId, value)
      : this.service.createStudent(value);
    request.subscribe({
      next: () => {
        this.success = this.editingId ? 'Student details updated.' : 'Student added successfully.';
        this.error = ''; this.closeForm(); this.loadStudents();
      },
      error: err => { this.error = err.error?.message || 'Could not save student.'; }
    });
  }

  remove(student: Student): void {
    if (!student._id || !confirm(`Delete ${student.name}? This cannot be undone.`)) return;
    this.service.deleteStudent(student._id).subscribe({
      next: () => { this.success = 'Student deleted successfully.'; this.error = ''; this.loadStudents(); },
      error: err => this.error = err.error?.message || 'Could not delete student.'
    });
  }

  get activeCount(): number { return this.students.filter(s => s.status === 'Active').length; }
  get departmentCount(): number { return new Set(this.students.map(s => s.department)).size; }
  fieldInvalid(name: string): boolean {
    const control = this.form.get(name);
    return !!control && control.invalid && control.touched;
  }
}