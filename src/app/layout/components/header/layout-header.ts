import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'layout-header',
  imports: [],
  templateUrl: './layout-header.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class:
      'fixed top-0 left-0 right-0 z-50 h-16 bg-gray-900 border-b border-gray-700 flex items-center justify-between px-4 sm:px-6 lg:px-8',
  },
})
export class LayoutHeader { }
