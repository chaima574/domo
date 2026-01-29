import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employe } from '../model/employe';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl = 'http://localhost:8080/employes';

  constructor(private http: HttpClient) {}

  /* -------------------------
     WRAPPER METHODS (utilisés
     dans ton composant)
  ----------------------------*/

  create(newEmp: Employe): Observable<Employe> {
    return this.createEmploye(newEmp);
  }

  delete(id: number): Observable<any> {
    return this.deleteEmploye(id);
  }

  update(id: number, emp: Employe): Observable<Employe> {
    return this.updateEmploye(id, emp);
  }

  getProjectsByEmploye(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${id}/projects`);
  }


  /* --------------------------------
       CRUD EMPLOYES (appel backend)
  ---------------------------------*/

  // 1 - LISTE
  getEmployes(): Observable<Employe[]> {
    return this.http.get<Employe[]>(this.apiUrl);
  }

  // 2 - CREATION
  createEmploye(emp: Employe): Observable<Employe> {
    return this.http.post<Employe>(this.apiUrl, emp);
  }

  // 3 - GET BY ID
  getEmployeById(id: number): Observable<Employe> {
    return this.http.get<Employe>(`${this.apiUrl}/${id}`);
  }

  // 4 - UPDATE
  updateEmploye(id: number, emp: Employe): Observable<Employe> {
    return this.http.put<Employe>(`${this.apiUrl}/${id}`, emp);
  }

  // 5 - DELETE
  deleteEmploye(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }

  // 6 - SEARCH
  searchEmployes(keyword: string): Observable<Employe[]> {
    return this.http.get<Employe[]>(`${this.apiUrl}/search?keyword=${keyword}`);
  }

}
