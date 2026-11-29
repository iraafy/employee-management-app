
//#region IMPORT

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { EmployeeModel } from '../../../models/employee.model';
import { AppService } from '../../../services/app.service';

//#endregion


//#region COMPONENT

@Component
(
	{
		selector: 'app-employee-detail',
		standalone: false,
		templateUrl: './employee-detail.component.html',
		styleUrl: './employee-detail.component.css'
	}
)

//#endregion


//#region CLASS

export class EmployeeDetailComponent implements OnInit
{
	//#region ATTRIBUTE

	public modelEmployee?: EmployeeModel;

	//#endregion


	//#region CONSTRUCTOR

	constructor (private readonly route: ActivatedRoute, private readonly router: Router, private readonly appService: AppService)
	{

	}

	//#endregion


	//#region INIT

	public ngOnInit(): void
	{
		const id = Number(this.route.snapshot.paramMap.get('id'));

		this.modelEmployee = this.appService.getEmployeeById(id);

		if (!this.modelEmployee)
		{
			this.router.navigate(['/employees']);
		}
	}

	//#endregion


	//#region NAVIGATION

	public goToList(): void
	{
		this.router.navigate(['/employees']);
	}

	//#endregion
}

//#endregion
