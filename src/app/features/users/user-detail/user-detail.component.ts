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
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly service: UsersService,
    private readonly snack: MatSnackBar
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.service.getById(id).subscribe({
      next: (data) => this.user = data,
      error: () => {
        this.snack.open('Erro ao carregar usuário', 'Fechar', { duration: 3000 });
        this.router.navigate(['/users']);
      }
    });
  }

  back(): void {
    this.router.navigate(['/users']);
  }

  edit(): void {
    if (this.user?.id) {
      this.router.navigate(['/users/edit', this.user.id]);
    }
  }
}
