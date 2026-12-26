import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Student {
  _id?: string;
  studentId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  year: number;
  status: 'Active' | 'Inactive';
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);
  private api = '/api/students';

  getStudents(search = ''): Observable<Student[]> {
    const suffix = search ? `?search=${encodeURIComponent(search)}` : '';
    return this.http.get<Student[]>(this.api + suffix);
  }
  createStudent(student: Student): Observable<Student> {
    return this.http.post<Student>(this.api, student);
  }
  updateStudent(id: string, student: Student): Observable<Student> {
    return this.http.put<Student>(`${this.api}/${id}`, student);
  }
  deleteStudent(id: string): Observable<{message: string}> {
    return this.http.delete<{message: string}>(`${this.api}/${id}`);
  }
}