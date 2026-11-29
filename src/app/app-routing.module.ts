//#region IMPORT

import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LoginComponent } from "./components/login/login.component";
import { EmployeeListComponent } from "./components/employee/employee-list/employee-list.component";
import { EmployeeDetailComponent } from "./components/employee/employee-detail/employee-detail.component";
import { EmployeeInsertComponent } from "./components/employee/employee-insert/employee-insert.component";
import { EmployeeUpdateComponent } from "./components/employee/employee-update/employee-update.component";

//#endregion


//#region DECLARATION

const arrayRoute: Routes =
	[
		{
			path: '',
			redirectTo: 'login',
			pathMatch: 'full'
		},
		{
			path: 'login',
			component: LoginComponent
		},
		{
			path: 'employees',
			component: EmployeeListComponent
		},
		{
			path: 'employees/add',
			component: EmployeeInsertComponent
		},
		{
			path: 'employees/update/:id',
			component: EmployeeUpdateComponent
		},
		{
			path: 'employees/detail/:id',
			component: EmployeeDetailComponent
		},
		{
			path: '**',
			redirectTo: 'login'
		}
	];

//#endregion


//#region MODULE

@NgModule({
	imports: [
		RouterModule.forRoot(arrayRoute)
	],
	exports: [
		RouterModule
	]
})

//#endregion


//#region CLASS

export class AppRoutingModule { }

//#endregion
