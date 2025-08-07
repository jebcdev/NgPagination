import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Post } from '@app/interfaces';

@Component({
  selector: 'post-preview-card',
  imports: [],
  templateUrl: './post-preview-card.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PostPreviewCard {
  post = input.required<Post>();
}
