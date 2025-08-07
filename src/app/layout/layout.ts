import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LayoutHeader, LayoutMain, LayoutFooter } from './components';
@Component({
  selector: 'layout',
  imports: [LayoutHeader, LayoutMain, LayoutFooter],
  templateUrl: './layout.html',
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex flex-col min-h-screen bg-gray-800 text-gray-200',
  },
})
export class Layout {}

export default Layout;
