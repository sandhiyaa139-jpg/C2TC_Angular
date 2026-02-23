import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from './services/admin.service';
import { Admin } from './models/admin.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  admins: Admin[] = [];
  adminData: Admin = { name: '', email: '', password: '' };
  isEditMode = false;

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.refreshTable();
  }

  refreshTable() {
    this.adminService.getAllAdmins().subscribe(data => this.admins = data);
  }

  submitForm() {
    if (this.isEditMode && this.adminData.adminId) {
      this.adminService.updateAdmin(this.adminData.adminId, this.adminData).subscribe(() => {
        this.reset();
        this.refreshTable();
      });
    } else {
      this.adminService.saveAdmin(this.adminData).subscribe(() => {
        this.reset();
        this.refreshTable();
      });
    }
  }

  editAdmin(admin: Admin) {
    this.isEditMode = true;
    this.adminData = { ...admin };
  }

  deleteAdmin(id: number) {
    if (confirm('Delete this record?')) {
      this.adminService.deleteAdmin(id).subscribe(() => this.refreshTable());
    }
  }

  reset() {
    this.isEditMode = false;
    this.adminData = { name: '', email: '', password: '' };
  }
}