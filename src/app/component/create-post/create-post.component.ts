import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostService, Post } from '../../services/post.service';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-post.component.html',
  styleUrls: ['./create-post.component.css']
})
export class CreatePostComponent {
  private readonly postService = inject(PostService);

  post: Omit<Post, 'id'> = {
    userId: 1,
    title: '',
    body: ''
  };

  feedback = '';
  isSubmitting = false;

  submit(): void {
    if (!this.post.title.trim() || !this.post.body.trim()) {
      this.feedback = 'Title and body are required.';
      return;
    }

    this.isSubmitting = true;
    this.feedback = '';

    this.postService.createPost(this.post).subscribe({
      next: (createdPost) => {
        this.feedback = `Post created successfully with id ${createdPost.id}.`;
        this.post = { userId: 1, title: '', body: '' };
      },
      error: () => {
        this.feedback = 'Unable to create the post. Please try again later.';
      },
      complete: () => {
        this.isSubmitting = false;
      }
    });
  }
}
