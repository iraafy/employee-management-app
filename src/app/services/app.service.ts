
//#region IMPORT

import { Injectable } from '@angular/core';

import { EmployeeModel } from '../models/employee.model';
import { EMPLOYEE_DATA } from '../constant/data/employee.data';
import { ENUM_SORT_DIRECTION } from '../constant/enum.constant';

//#endregion


//#region SERVICE

@Injectable
(
	{
		providedIn: 'root'
	}
)

//#endregion


//#region CLASS

export class AppService
{
	//#region ATTRIBUTE

	private readonly storageKey: string = 'employee-management-data';

	public arrayEmployees: EmployeeModel[] = [];

	public stringSearchKeyword: string;
	public stringSearchGroup: string;
	public stringSearchStatus: string;
	public stringSortField: keyof EmployeeModel;

	public numberPageSize: number;
	public numberCurrentPage: number;

	public enumSortDirection: ENUM_SORT_DIRECTION;

	//#endregion


	//#region CONSTRUCTOR

	constructor()
	{
		this.stringSearchKeyword = "";
		this.stringSearchGroup = "";
		this.stringSearchStatus = "";
		this.stringSortField = "id";

		this.numberPageSize = 10;
		this.numberCurrentPage = 1;

		this.enumSortDirection = ENUM_SORT_DIRECTION.ASC;

		this.loadEmployees();
	}

	//#endregion


	//#region LOGIN

	public login(username: string, password: string): boolean
	{
		if (username === 'admin' && password === 'admin123')
		{
			localStorage.setItem('isLoggedIn', 'true');

			return true;
		}

		return false;
	}

	public isLoggedIn(): boolean
	{
		return localStorage.getItem('isLoggedIn') === 'true';
	}

	public logout(): void
	{
		localStorage.removeItem('isLoggedIn');
	}

	//#endregion


	//#region LOAD FUNCTION

	private loadEmployees(): void
	{
		const savedData = localStorage.getItem(this.storageKey);

		if (savedData)
		{
			const modelParsedEmployee: EmployeeModel[] = JSON.parse(savedData);

			this.arrayEmployees = modelParsedEmployee.map
			(
				(item) =>
				{
					const employee = new EmployeeModel();

					employee.id = item.id;
					employee.username = item.username;
					employee.firstName = item.firstName;
					employee.lastName = item.lastName;
					employee.email = item.email;

					if (item.birthDate)
					{
						employee.birthDate = new Date(item.birthDate);
					}

					employee.basicSalary = item.basicSalary;
					employee.status = item.status;
					employee.group = item.group;

					if (item.description)
					{
						employee.description = new Date(item.description);
					}

					return employee;
				}
			);
		}
		else
		{
			this.arrayEmployees = EMPLOYEE_DATA.map
			(
				(item) =>
				{
					const modelEmployee = new EmployeeModel();

					modelEmployee.id = item.id;
					modelEmployee.username = item.username;
					modelEmployee.firstName = item.firstName;
					modelEmployee.lastName = item.lastName;
					modelEmployee.email = item.email;
					modelEmployee.birthDate = item.birthDate;
					modelEmployee.basicSalary = item.basicSalary;
					modelEmployee.status = item.status;
					modelEmployee.group = item.group;
					modelEmployee.description = item.description;

					return modelEmployee;
				}
			);

			this.saveEmployees();
		}
	}

	//#endregion


	//#region CRUD EMPLOYE

	public getEmployees(): EmployeeModel[]
	{
		return this.arrayEmployees;
	}

	public getEmployeeById(id: number): EmployeeModel | undefined
	{
		for (const employee of this.arrayEmployees)
		{
			if (employee.id === id)
			{
				return employee;
			}
		}

		return undefined;
	}

	public addEmployee(employee: EmployeeModel): void
	{
		const newEmployee = new EmployeeModel();
		let numberMaxID = 0;

		for (const item of this.arrayEmployees)
		{
			if (item.id !== undefined && item.id > numberMaxID)
			{
				numberMaxID = item.id;
			}
		}

		newEmployee.id = numberMaxID + 1;
		newEmployee.username = employee.username;
		newEmployee.firstName = employee.firstName;
		newEmployee.lastName = employee.lastName;
		newEmployee.email = employee.email;
		newEmployee.birthDate = employee.birthDate;
		newEmployee.basicSalary = employee.basicSalary;
		newEmployee.status = employee.status;
		newEmployee.group = employee.group;
		newEmployee.description = employee.description;

		this.arrayEmployees.push(newEmployee);

		this.saveEmployees();
	}

	public updateEmployee(employee: EmployeeModel): boolean
	{
		const numberIndex = this.arrayEmployees.findIndex
		(
			(item) => item.id === employee.id
		);

		if (numberIndex === -1)
		{
			return false;
		}

		const updatedEmployee = new EmployeeModel();

		updatedEmployee.id = employee.id;
		updatedEmployee.username = employee.username;
		updatedEmployee.firstName = employee.firstName;
		updatedEmployee.lastName = employee.lastName;
		updatedEmployee.email = employee.email;
		updatedEmployee.birthDate = employee.birthDate;
		updatedEmployee.basicSalary = employee.basicSalary;
		updatedEmployee.status = employee.status;
		updatedEmployee.group = employee.group;
		updatedEmployee.description = employee.description;

		this.arrayEmployees[numberIndex] = updatedEmployee;

		this.saveEmployees();

		return true;
	}

	public deleteEmployee(id: number): boolean
	{
		const index = this.arrayEmployees.findIndex
		(
			(employee) => employee.id === id
		);

		if (index === -1)
		{
			return false;
		}

		this.arrayEmployees.splice(index, 1);

		this.saveEmployees();

		return true;
	}

	private saveEmployees(): void
	{
		localStorage.setItem
		(
			this.storageKey,
			JSON.stringify(this.arrayEmployees)
		);
	}

	//#endregion

}

//#endregion
