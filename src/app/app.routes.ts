import { Routes } from '@angular/router';
import { Homepage } from './page/homepage/homepage';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { DashboardList } from './page/dashboard/dashboard-list';
import { authGuard } from './core/guards';
import { Form } from './page/dashboard/form/form';

export const routes: Routes = [
    {
        path: '',
        component: Homepage,
        title: 'Home'
    },
    {
        path: 'login',
        component: Login,
        title: 'Login'
    },
    {
        path: 'register',
        component: Register,
        title: 'Register'
    },
    {
        path: 'dashboard',
        component: DashboardList,
        title: 'Book List',
        canActivate: [authGuard]
    },
    {
        path: 'dashboard/create',
        component: Form,
        title: 'Create Book',
        canActivate: [authGuard]
    },
    {
        path: 'dashboard/edit/:id',
        component: Form,
        title: 'Edit Book',
        canActivate: [authGuard]
    },
    {
        path: '**',
        redirectTo: '',
        pathMatch: 'full'
    }
];
