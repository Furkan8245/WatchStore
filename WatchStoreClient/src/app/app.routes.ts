import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { watchGuard } from './guards/watch.guard';
import { PATHS } from './shared/constants/paths.constant';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./shared/layouts/public-layout/public-layout.component').then(m => m.PublicLayoutComponent),
    children: [
      {
        path: PATHS.home,
        loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'watches',
        loadComponent: () => import('./pages/watches/watches.component').then(m => m.WatchesComponent)
      },
      {
        path: 'brands',
        loadComponent: () => import('./pages/brands/brands-page.component').then(m => m.BrandsPageComponent)
      },
      {
        path: PATHS.about,
        loadComponent: () => import('./components/about-us/about-us.component').then(m => m.AboutUsComponent)
      },
      {
        path: 'contact',
        loadComponent: () => import('./components/contact/contact.component').then(m => m.ContactComponent)
      },
      {
        path: 'info/:slug',
        loadComponent: () => import('./pages/information-page/information-page.component').then(m => m.InformationPageComponent)
      },
      {
        path: PATHS.login,
        loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
      },
      {
        path: PATHS.watchDetail,
        loadComponent: () =>
          import('./pages/watch-detail/watch-detail.component').then(m => m.WatchDetailComponent),
        canActivate: [watchGuard]
      },
      {
        path: 'cart',
        loadComponent: () => import('./components/cart/cart.component').then(m => m.CartComponent)
      }
    ]
  },
  {
    path: PATHS.adminRoot,
    loadComponent: () =>
      import('./shared/layouts/admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: '',
        redirectTo: PATHS.dashboard,
        pathMatch: 'full'
      },
      {
        path: PATHS.dashboard,
        loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      {
        path: PATHS.admin,
        loadComponent: () => import('./pages/admin/admin.component').then(m => m.AdminComponent),
        data: { roles: ['Admin'] },
        children: [
          { path: '', redirectTo: PATHS.watches, pathMatch: 'full' },
          {
            path: PATHS.watches,
            loadComponent: () => import('./pages/admin/components/watch-management/watch-management.component').then(m => m.WatchManagementComponent)
          },
          {
            path: 'brands',
            loadComponent: () => import('./pages/admin/components/brand-management/brand-management.component').then(m => m.BrandManagementComponent)
          },
          {
            path: PATHS.aboutUsAdmin,
            loadComponent: () => import('./components/admin/about-us-admin/about-us-admin.component').then(m => m.AboutUsAdminComponent)
          },
          {
            path: PATHS.sliders,
            loadComponent: () => import('./components/admin/slider-management/slider-management.component').then(m => m.SliderManagementComponent)
          },
          {
            path: 'contact-management',
            loadComponent: () => import('./components/admin/admin-contact/admin-contact.component').then(m => m.AdminContactComponent)
          }
        ]
      }
    ]
  },
  {
    path: PATHS.notFound,
    loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent)
  },
  {
    path: '**',
    redirectTo: PATHS.notFound
  }
];