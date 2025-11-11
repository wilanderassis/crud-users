import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatOptionModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { Subject, takeUntil } from 'rxjs';

import { UsersService } from '../../../core/services/user.service';
import { User } from '../../../core/interfaces/user';

type UserForm = Omit<User, 'id'>;

@Component({
  standalone: true,
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    MatOptionModule,
    MatIconModule,
    MatSelectModule
  ]
})
export class UserFormComponent implements OnInit, OnDestroy {

  form!: FormGroup;
  title = 'Novo Usuário';
  id?: number;
  private destroy$ = new Subject<void>();

  constructor(
    private readonly _fb: FormBuilder,
    private readonly _userService: UsersService,
    private readonly _route: ActivatedRoute,
    private readonly _router: Router,
    private readonly _snack: MatSnackBar
  ) { }

  ngOnInit(): void {
    const param = this._route.snapshot.paramMap.get('id');
    this.id = param ? +param : undefined;

    this.form = this._fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10,11}$/)]],
      role: ['', [Validators.required]]
    });

    if (this.id) {
      this.title = 'Editar Usuário';
      this._userService.getById(this.id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (user) => this.form.patchValue(user),
          error: () => this._snack.open('Erro ao carregar usuário', 'Fechar', { duration: 3000 })
        });
    }
  }

  save(): void {
    if (this.form.invalid) return;

    this.form.disable();

    const payload: UserForm = this.form.value;
    const request$ = this.id
      ? this._userService.update(this.id, payload)
      : this._userService.create(payload);

    request$
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this._snack.open(
            this.id ? 'Usuário atualizado!' : 'Usuário criado!',
            'Fechar',
            { duration: 2000 }
          );
          this._router.navigate(['/users']);
        },
        error: () => {
          this._snack.open('Erro ao salvar', 'Fechar', { duration: 2000 });
          this.form.enable();
        }
      });
  }

  cancel(): void {
    this.form.reset();
    this._router.navigate(['/users']);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
