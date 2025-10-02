import { Routes } from '@angular/router';
import { HomePage } from './home/home.page';
import { Page2Page } from './page2/page2.page';

const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'page2', component: Page2Page },
  { path: 'page3', loadComponent: () => import('./page3/page3.page').then(m => m.Page3Page) },
];

export default routes;