
//#region IMPORT

import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PipeModule } from './functions/pipes/pipe.module';

import { AppComponent } from './components/root/app.component';
import { AppRoutingModule } from './app-routing.module';

import { LoginComponent } from './components/login/login.component';
import { EmployeeListComponent } from './components/employee/employee-list/employee-list.component';
import { EmployeeInsertComponent } from './components/employee/employee-insert/employee-insert.component';
import { EmployeeDetailComponent } from './components/employee/employee-detail/employee-detail.component';
import { EmployeeUpdateComponent } from './components/employee/employee-update/employee-update.component';

//#endregion


//#region MODULE

@NgModule
(
	{
		declarations:
		[
			AppComponent,
			LoginComponent,
			EmployeeListComponent,
			EmployeeInsertComponent,
			EmployeeDetailComponent,
   			EmployeeUpdateComponent
		],
		imports:
		[
			BrowserModule,
			CommonModule,
			FormsModule,
			PipeModule,
			ReactiveFormsModule,
			AppRoutingModule,
		],
		providers:
		[
			
		],
		bootstrap:
		[
			AppComponent
		]
	}
)

//#endregion


//#region CLASS

export class AppModule
{

}

//#endregion
