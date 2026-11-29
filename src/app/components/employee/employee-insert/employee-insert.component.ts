//#region IMPORT

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { EmployeeModel } from '../../../models/employee.model';
import { AppService } from '../../../services/app.service';
import { DATA_EMPLOYEE_GROUPS } from '../../../constant/data/employee.data';

//#endregion


//#region COMPONENT

@Component
(
	{
		selector: 'app-employee-insert',
		standalone: false,
		templateUrl: './employee-insert.component.html',
		styleUrl: './employee-insert.component.css'
	}
)

//#endregion


//#region CLASS

export class EmployeeInsertComponent implements OnInit
{
	//#region ATTRIBUTE

	public _modelEmployee: EmployeeModel;

	public _arrayEmployeeGroups: Array<string>;

	public _stringNotificationMessage: string;
	public _stringNotificationType: string;

	public _dateMaximum: string;

	//#endregion


	//#region CONSTRUCTOR

	constructor(private readonly _appService: AppService, private readonly _router: Router)
	{
		this._modelEmployee = new EmployeeModel();

		this._arrayEmployeeGroups = DATA_EMPLOYEE_GROUPS;

		this._stringNotificationMessage = "";
		this._stringNotificationType = "";

		this._dateMaximum = new Date().toISOString().split('T')[0];
	}

	//#endregion


	// #region ONINIT

	ngOnInit(): void
	{
		this.checkIsLoggedIn();
	}

	// #endregion


	// #region CHECK

	private checkIsLoggedIn(): void
	{
		if (!this._appService.isLoggedIn())
		{
			this._router.navigate(['/login']);
		}
	}

	// #endregion


	//#region SUBMIT

	public onSubmit(): void
	{
		const booleanIsValid: boolean = this._modelEmployee.validateEmployee();

		if (!booleanIsValid)
		{
			this._stringNotificationMessage = this._modelEmployee.validationMessege!;
			this._stringNotificationType = 'danger';

			return;
		}

		const modelEmployee = new EmployeeModel();

		modelEmployee.username = this._modelEmployee.username?.trim();
		modelEmployee.firstName = this._modelEmployee.firstName?.trim();
		modelEmployee.lastName = this._modelEmployee.lastName?.trim();
		modelEmployee.email = this._modelEmployee.email?.trim();
		modelEmployee.birthDate = new Date(this._modelEmployee.birthDate ?? '');
		modelEmployee.basicSalary = Number(this._modelEmployee.basicSalary);
		modelEmployee.status = this._modelEmployee.status;
		modelEmployee.group = this._modelEmployee.group;
		modelEmployee.description = new Date(this._modelEmployee.description ?? '');

		this._appService.addEmployee(modelEmployee);

		this._router.navigate
		(
			['/employees'],
			{
				state:
				{
					notificationMessage: 'Employee created successfully.',
					notificationType: 'success'
				}
			}
		);
	}

	//#endregion


	//#region NAVIGATION

	public goToList(): void
	{
		this._router.navigate(['/employees']);
	}

	//#endregion
}

//#endregion