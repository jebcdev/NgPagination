import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'layout-main',
  imports: [RouterOutlet],
  templateUrl: './layout-main.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex-1 mt-16 mb-16 min-h-0 overflow-auto px-4 py-6 sm:px-6 lg:px-8',
  },
})
export class LayoutMain {}
