import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UsersService } from '../../../core/services/user.service';
import { User } from '../../../core/interfaces/user';

@Component({
  standalone: true,
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.scss'],
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ]
})
export class UserDetailComponent implements OnInit {
  user?: User;

  constructor(
    private readonly _route: ActivatedRoute,
    private readonly _router: Router,
    private readonly _service: UsersService,
    private readonly _snack: MatSnackBar
  ) { }

  ngOnInit(): void {
    const id = Number(this._route.snapshot.paramMap.get('id'));

    this._service.getById(id).subscribe({
      next: (data) => this.user = data,
      error: () => {
        this._snack.open('Erro ao carregar usuário', 'Fechar', { duration: 3000 });
        this._router.navigate(['/users']);
      }
    });
  }

  back(): void {
    this._router.navigate(['/users']);
  }

  edit(): void {
    if (this.user?.id) {
      this._router.navigate(['/users/edit', this.user.id]);
    }
  }
}
