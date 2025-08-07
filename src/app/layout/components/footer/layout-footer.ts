import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'layout-footer',
  imports: [],
  templateUrl: './layout-footer.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class:
      'fixed bottom-0 left-0 right-0 z-40 h-16 bg-gray-900 border-t border-gray-700 flex items-center justify-center px-4 sm:px-6 lg:px-8',
  },
})
export class LayoutFooter {
  protected readonly currentYear = signal(new Date().getFullYear());
}
