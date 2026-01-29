import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import * as bootstrap from 'bootstrap';

import { EmployeeService } from '../service/employee';
import { ToastService } from '../service/toast-service';
import { Employe } from '../model/employe';

@Component({
  selector: 'app-employes',
  standalone: true,
  templateUrl: './employes.html',
  styleUrls: ['./employes.css'],
  imports: [CommonModule, FormsModule, NgxPaginationModule]
})
export class Employes {

  employes: Employe[] = [];
  erreur = '';
  keyword = '';
  p = 1;

  // champs ajout employé
  nom = '';
  prenom = '';
  email = '';
  tel = '';

  // instances modals
  modalAdd: any;
  modalEdit: any;
  modalDelete: any;

  editEmp?: Employe;
  selectedId?: number;

  constructor(
    private empService: EmployeeService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.loadEmployes();
  }

  /** Charger tous les employés */
  loadEmployes() {
    this.empService.getEmployes().subscribe({
      next: data => this.employes = data,
      error: err => this.erreur = err.error
    });
  }

  /** RECHERCHE */
  filter() {
    if (!this.keyword.trim()) {
      return this.loadEmployes();
    }

    this.empService.searchEmployes(this.keyword).subscribe({
      next: data => this.employes = data,
      error: err => this.toast.show(err.error, 'danger')
    });
  }

  /** Ouvrir modal d'ajout */
  openAddModal() {
    this.nom = "";
    this.prenom = "";
    this.email = "";
    this.tel = "";

    const el = document.getElementById('addEmployeModal');
    this.modalAdd = new bootstrap.Modal(el!);
    this.modalAdd.show();
  }

  /** Ajouter un employé */
  onAdd(form: any) {
    if (form.invalid) return;

   const emp: Employe = {
  nom: this.nom,
  prenom: this.prenom,
  email: this.email,
  tel: this.tel
};


    this.empService.createEmploye(emp).subscribe({
      next: () => {
        this.toast.show("Employé ajouté avec succès", "success");
        this.loadEmployes();
        form.reset();
        this.modalAdd.hide();
      },
      error: err => this.toast.show(err.error, 'danger')
    });
  }

  /** Ouvrir modal de modification */
  openEditModal(emp: Employe) {
    this.editEmp = { ...emp };

    const el = document.getElementById('editEmployeModal');
    this.modalEdit = new bootstrap.Modal(el!);
    this.modalEdit.show();
  }

  /** Confirmer modification */
 confirmEdit() {
  if (!this.editEmp) return;

  const empToUpdate = {
    nom: this.editEmp.nom,
    prenom: this.editEmp.prenom,
    email: this.editEmp.email,
    tel: this.editEmp.tel,
    projets: this.editEmp.projets || []
  };

  this.empService.updateEmploye(this.editEmp.id!, empToUpdate).subscribe({
    next: () => {
      this.toast.show("Employé modifié avec succès", "success");
      this.loadEmployes();
      this.modalEdit.hide();
    },
    error: err => this.toast.show(err.error, 'danger')
  });
}


  /** Ouvrir modal suppression */
  openDeleteModal(id: number) {
    this.selectedId = id;

    const el = document.getElementById('deleteEmployeModal');
    this.modalDelete = new bootstrap.Modal(el!);
    this.modalDelete.show();
  }

  /** Confirmer suppression */
  confirmDelete() {
    if (!this.selectedId) return;

    this.empService.deleteEmploye(this.selectedId).subscribe({
      next: () => {
        this.toast.show("Employé supprimé avec succès", "success");
        this.loadEmployes();
        this.modalDelete.hide();
      },
      error: err => this.toast.show(err.error, 'danger')
    });
  }

  /** trackBy pour ngFor */
  trackByEmpId(index: number, emp: Employe): number | undefined {
    return emp.id;
  }
}
