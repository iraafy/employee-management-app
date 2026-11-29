//#region IMPORT

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { EmployeeModel } from '../../../models/employee.model';
import { AppService } from '../../../services/app.service';
import { DATA_EMPLOYEE_GROUPS } from '../../../constant/data/employee.data';

//#endregion


//#region COMPONENT

@Component
(
	{
		selector: 'app-employee-update',
		standalone: false,
		templateUrl: './employee-update.component.html',
		styleUrl: './employee-update.component.css'
	}
)

//#endregion


//#region CLASS

export class EmployeeUpdateComponent implements OnInit
{
	//#region ATTRIBUTE

	public _modelEmployee: EmployeeModel;

	public _arrayEmployeeGroups: Array<string>;

	public _stringGroupSearch: string;
	public _stringNotificationMessage: string;
	public _stringNotificationType: string;

	public _numberEmployeeId: number;

	public _dateMaximum: string;

	public _stringBirthDate: string;
	public _stringDescription: string;

	//#endregion


	//#region CONSTRUCTOR

	constructor(private readonly _appService: AppService, private readonly _route: ActivatedRoute, private readonly _router: Router)
	{
		this._numberEmployeeId = Number(this._route.snapshot.paramMap.get('id'));

		this._modelEmployee = new EmployeeModel();

		this._arrayEmployeeGroups = DATA_EMPLOYEE_GROUPS;

		this._stringGroupSearch = "";
		this._stringNotificationMessage = "";
		this._stringNotificationType = "";
		this._stringBirthDate = "";
		this._stringDescription = "";

		this._dateMaximum = new Date().toISOString().split('T')[0];
	}

	//#endregion


	//#region ONINIT

	ngOnInit(): void
	{
		this.checkIsLoggedIn();
	}

	//#endregion


	//#region CHECK

	private checkIsLoggedIn(): void
	{
		if (!this._appService.isLoggedIn())
		{
			this._router.navigate(['/login']);
		}
		else
		{
			this.loadEmployee();
		}
	}

	//#endregion


	//#region LOAD

	private loadEmployee(): void
	{
		const modelEmployee = this._appService.getEmployeeById(this._numberEmployeeId);

		if (!modelEmployee)
		{
			this._router.navigate(['/employees']);

			return;
		}

		this._modelEmployee = new EmployeeModel();

		this._modelEmployee.id = modelEmployee.id;
		this._modelEmployee.username = modelEmployee.username;
		this._modelEmployee.firstName = modelEmployee.firstName;
		this._modelEmployee.lastName = modelEmployee.lastName;
		this._modelEmployee.email = modelEmployee.email;
		this._stringBirthDate = new Date(modelEmployee.birthDate!).toISOString().split('T')[0];
		this._modelEmployee.basicSalary = modelEmployee.basicSalary;
		this._modelEmployee.status = modelEmployee.status;
		this._modelEmployee.group = modelEmployee.group;
		this._stringDescription = new Date(modelEmployee.description!).toISOString().split('T')[0];
	}

	//#endregion


	//#region FILTER

  
	//#endregion


	//#region UPDATE

	public onUpdate(): void
	{
		const employee = new EmployeeModel();

		employee.id = this._numberEmployeeId;
		employee.username = this._modelEmployee.username?.trim();
		employee.firstName = this._modelEmployee.firstName?.trim();
		employee.lastName = this._modelEmployee.lastName?.trim();
		employee.email = this._modelEmployee.email?.trim();
		employee.birthDate = new Date(this._stringBirthDate);
		employee.basicSalary = Number(this._modelEmployee.basicSalary);
		employee.status = this._modelEmployee.status;
		employee.group = this._modelEmployee.group;
		employee.description = new Date(this._stringDescription);

		const booleanIsValid: boolean = employee.validateEmployee();

		if (!booleanIsValid)
		{
			this._stringNotificationMessage = employee.validationMessege!;
			this._stringNotificationType = 'danger';

			return;
		}

		const booleanIsSuccess = this._appService.updateEmployee(employee);

		if (!booleanIsSuccess)
		{
			this._stringNotificationMessage = 'Employee ID not found.';
			this._stringNotificationType = 'danger';

			return;
		}

		this._router.navigate
		(
			['/employees'],
			{
				state:
				{
					notificationMessage: 'Employee updated successfully.',
					notificationType: 'warning'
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