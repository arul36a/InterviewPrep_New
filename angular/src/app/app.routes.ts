import { Routes } from '@angular/router';
import { Home } from './home/home';
import { EmployeeComponent } from './employee/employee.component';
import { AppComponent } from './employee/app.component';

export const routes: Routes = [{ path: '', component: Home }, { path: 'app', component: AppComponent }];
