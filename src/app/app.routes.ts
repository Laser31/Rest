import { Routes } from '@angular/router';
import { UsersComponent } from './component/users/users.component';
import { CreatePostComponent } from './component/create-post/create-post.component';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  { path: 'users', component: UsersComponent },
  { path: 'posts/new', component: CreatePostComponent },
  { path: '**', redirectTo: 'users' }
];

