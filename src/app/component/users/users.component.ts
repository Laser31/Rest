import { Component, inject }       from '@angular/core';
import { toSignal }                from '@angular/core/rxjs-interop';
import { CommonModule }            from '@angular/common';
import { UserService }             from '../../services/user.service';

@Component({
  selector:    'app-users',
  standalone:  true,
  imports:     [CommonModule],
  templateUrl: './users.component.html',
})
export class UsersComponent {
  private userService = inject(UserService);
  users = toSignal(this.userService.getUsers());
}
