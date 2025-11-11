import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTableModule } from '@angular/material/table';
import { ConfirmDialogComponent } from '../../../shared/confirm-dialog/confirm-dialog.component';


import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';

import { FormsModule } from '@angular/forms';
import { User } from '../../../core/interfaces/user';
import { UsersService } from '../../../core/services/user.service';

@Component({
  standalone: true,
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.scss'],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatIconModule,
    MatCardModule,
    MatSnackBarModule,
    MatDialogModule
  ]
})
export class UserListComponent implements OnInit, OnDestroy {

  users: User[] = [];
  displayedColumns = ['id', 'name', 'email', 'phone', 'role', 'actions'];

  page = 1;
  limit = 5;
  total = 0;

  search = '';
  private searchTerm$ = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(
    private readonly _userService: UsersService,
    private readonly _snack: MatSnackBar,
    private readonly _dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.searchTerm$
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(text => {
        this.search = text;
        this.page = 1;
        this.loadUsers();
      });

    this.loadUsers();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get totalPages(): number {
    return Math.max(Math.ceil(this.total / this.limit), 1);
  }

  loadUsers(): void {
    this._userService.getUsers(this.page, this.limit, this.search)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.users = response.data;
          this.total = response.total;
        },
        error: () => {
          this._snack.open('Erro ao carregar usuários', 'Fechar', { duration: 3000 });
        }
      });
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm$.next(value);
  }

  changePage(nextPage: number): void {
    if (nextPage < 1 || nextPage > this.totalPages) return;
    this.page = nextPage;
    this.loadUsers();
  }

  trackById(_: number, user: User) {
    return user.id;
  }

  deleteUser(id: number): void {
    const dialogRef = this._dialog.open(ConfirmDialogComponent, {
      width: '360px',
      disableClose: true,
      enterAnimationDuration: '250ms',
      exitAnimationDuration: '200ms',
      panelClass: 'custom-dialog-container',
      data: { message: 'Tem certeza que deseja excluir este usuário?' }
    });

    dialogRef.afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe(confirmed => {
        if (!confirmed) return;

        this._userService.delete(id)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: () => {
              this._snack.open('Usuário excluído com sucesso', 'Fechar', { duration: 2000 });
              if (this.users.length === 1 && this.page > 1) this.page--;
              this.loadUsers();
            },
            error: () => {
              this._snack.open('Erro ao excluir usuário', 'Fechar', { duration: 3000 });
            }
          });
      });
  }
}
