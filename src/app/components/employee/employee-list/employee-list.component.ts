
// #region IMPORT

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { EmployeeModel } from '../../../models/employee.model';
import { EmployeeFilterModel } from '../../../models/employeefilter.model';
import { AppService } from '../../../services/app.service';

import { DATA_EMPLOYEE_GROUPS } from '../../../constant/data/employee.data';
import { ENUM_SORT_DIRECTION } from '../../../constant/enum.constant';

// #endregion


// #region COMPONENT

@Component
(
	{
		selector: 'app-employee-list',
		standalone: false,
		templateUrl: './employee-list.component.html',
		styleUrl: './employee-list.component.css'
	}
)

// #endregion


// #region CLASS

export class EmployeeListComponent implements OnInit
{
	// #region ATTRIBUTE

	public _modelFilter: EmployeeFilterModel = new EmployeeFilterModel();

	public _arrayEmployees: Array<EmployeeModel>;
	public _arrayFilteredEmployees: Array<EmployeeModel>;
	public _arrayDataEmployeeGroups = DATA_EMPLOYEE_GROUPS;

	public _enumSortDirection = ENUM_SORT_DIRECTION;

	public _stringNotificationMessage: string;
	public _stringNotificationType: string;

	// #endregion


	// #region CONSTRUCTOR

	constructor(public readonly _appService: AppService, private readonly _router: Router)
	{
		this._modelFilter.keyword = this._appService.stringSearchKeyword;
		this._modelFilter.group = this._appService.stringSearchGroup;
		this._modelFilter.status = this._appService.stringSearchStatus;
		this._modelFilter.pageSize = this._appService.numberPageSize;

		this._arrayEmployees = [];
		this._arrayFilteredEmployees = [];

		this._stringNotificationMessage = "";
		this._stringNotificationType = "warning";
	}

	// #endregion


	// #region ONINIT

	ngOnInit(): void
	{
		this.checkIsLoggedIn();
		this.checkNotifications();
	}

	// #endregion


	// #region CHECK

	private checkIsLoggedIn(): void
	{
		if (!this._appService.isLoggedIn())
		{
			this._router.navigate(['/login']);
		}
		else
		{
			this.loadEmployees();
		}
	}

	private checkNotifications(): void
	{
		if (history.state.notificationMessage)
		{
			this._stringNotificationMessage = history.state.notificationMessage;
			this._stringNotificationType = history.state.notificationType;

			history.replaceState({}, document.title);
		}
	}

	// #endregion


	// #region LOAD

	public loadEmployees(): void
	{
		this._arrayEmployees = this._appService.getEmployees();

		this.filterEmployees();
	}

	// #endregion


	// #region FILTER

	public filterEmployees(): void
	{
		this._arrayFilteredEmployees = [];

		const keyword = this._modelFilter.keyword.trim().toLowerCase();

		for (const employee of this._arrayEmployees)
		{
			const username = employee.username ? employee.username.toLowerCase() : '';
			const firstName = employee.firstName ? employee.firstName.toLowerCase() : '';
			const lastName = employee.lastName ? employee.lastName.toLowerCase() : '';
			const email = employee.email ? employee.email.toLowerCase() : '';
			const fullName = `${firstName} ${lastName}`;

			const matchKeyword =
				!keyword ||
				username.includes(keyword) ||
				firstName.includes(keyword) ||
				lastName.includes(keyword) ||
				fullName.includes(keyword) ||
				email.includes(keyword);

			const matchGroup =
				!this._modelFilter.group ||
				employee.group === this._modelFilter.group;

			const matchStatus =
				!this._modelFilter.status ||
				employee.status === this._modelFilter.status;

			if (matchKeyword && matchGroup && matchStatus)
			{
				this._arrayFilteredEmployees.push(employee);
			}
		}
	}

	public onFilterChange(): void
	{
		this._appService.stringSearchKeyword = this._modelFilter.keyword;
		this._appService.stringSearchGroup = this._modelFilter.group;
		this._appService.stringSearchStatus = this._modelFilter.status;

		this._appService.numberCurrentPage = 1;
		this._appService.numberPageSize = Number(this._modelFilter.pageSize);

		this.filterEmployees();
	}

	public resetFilter(): void
	{
		this._modelFilter = new EmployeeFilterModel();

		this._appService.stringSearchKeyword = "";
		this._appService.stringSearchGroup = "";
		this._appService.stringSearchStatus = "";

		this._appService.numberCurrentPage = 1;
		this._appService.numberPageSize = this._modelFilter.pageSize;

		this.filterEmployees();
	}

	// #endregion


	// #region SORT

	public get sortedEmployees(): EmployeeModel[]
	{
		const employees = this._arrayFilteredEmployees.slice();
		const field = this._appService.stringSortField;

		return employees.sort((a, b) =>
		{
			const valueA = String(a[field]).toLowerCase();
			const valueB = String(b[field]).toLowerCase();

			if (valueA === valueB)
			{
				return 0;
			}

			if (this._appService.enumSortDirection === ENUM_SORT_DIRECTION.ASC)
			{
				return valueA > valueB ? 1 : -1;
			}

			return valueA < valueB ? 1 : -1;
		});
	}

	public onSort(field: keyof EmployeeModel): void
	{
		if (this._appService.stringSortField === field)
		{
			this._appService.enumSortDirection = this._appService.enumSortDirection === this._enumSortDirection.ASC
				? this._enumSortDirection.DESC
				: this._enumSortDirection.ASC;
		}
		else
		{
			this._appService.stringSortField = field;
			this._appService.enumSortDirection = this._enumSortDirection.ASC;
		}
	}

	// #endregion


	// #region PAGINATION

	public get paginatedEmployees(): EmployeeModel[]
	{
		const startIndex = (this._appService.numberCurrentPage - 1) * this._appService.numberPageSize;

		return this.sortedEmployees.slice
		(
			startIndex,
			startIndex + this._appService.numberPageSize
		);
	}

	public get totalPages(): number
	{
		return Math.ceil(this._arrayFilteredEmployees.length / this._appService.numberPageSize);
	}

	public get pageNumbers(): number[]
	{
		const arrayPages: number[] = [];
		const numberCurrentPage = this._appService.numberCurrentPage;
		const numberTotalPages = this.totalPages;

		let numberStartPage = numberCurrentPage - 1;
		let numberEndPage = numberCurrentPage + 1;

		if (numberStartPage < 1)
		{
			numberStartPage = 1;
		}

		if (numberEndPage > numberTotalPages)
		{
			numberEndPage = numberTotalPages;
		}

		if (numberEndPage - numberStartPage < 2)
		{
			if (numberStartPage === 1)
			{
				numberEndPage = numberStartPage + 2;
			}
			else
			{
				numberStartPage = numberEndPage - 2;
			}
		}

		if (numberStartPage < 1)
		{
			numberStartPage = 1;
		}

		if (numberEndPage > numberTotalPages)
		{
			numberEndPage = numberTotalPages;
		}

		for (let i = numberStartPage; i <= numberEndPage; i++)
		{
			arrayPages.push(i);
		}

		return arrayPages;
	}

	public changePage(page: number): void
	{
		if (page < 1 || page > this.totalPages)
		{
			return;
		}

		this._appService.numberCurrentPage = page;
	}

	// #endregion


	// #region DELETE

	public deleteEmployee(employee: EmployeeModel): void
	{
		if (employee.id === undefined)
		{
			return;
		}

		const employeeName = `${employee.firstName ? employee.firstName : ''} ${employee.lastName ? employee.lastName : ''}`.trim();

		const confirmation = confirm
		(
			`Are you sure you want to delete ${employeeName || employee.username}?`
		);

		if (!confirmation)
		{
			return;
		}

		this._appService.deleteEmployee(employee.id);

		this.loadEmployees();

		if (this._appService.numberCurrentPage > this.totalPages)
		{
			this._appService.numberCurrentPage = this.totalPages;
		}

		this.showNotification('Employee successfully deleted.', 'danger');
	}

	// #endregion


	// #region NOTIFICATION

	public showNotification(message: string, type: string): void
	{
		this._stringNotificationMessage = message;
		this._stringNotificationType = type;
	}

	// #endregion


	// #region NAVIGATION

	public goToInsert(): void
	{
		this._router.navigate(['/employees/add']);
	}

	public goToDetail(id?: number): void
	{
		if (id === undefined)
		{
			return;
		}

		this._router.navigate(['/employees/detail', id]);
	}

	public goToUpdate(id?: number): void
	{
		if (id === undefined)
		{
			return;
		}

		this._router.navigate(['/employees/update', id]);
	}
	
	public goToLogin(id?: number): void
	{
		this._router.navigate(['/login']);
	}

	// #endregion


	// #region SIGN OUT

	public onSignOut(): void
	{
		this.resetFilter();
		this._appService.logout();
		this.goToLogin();
	}

	// #endregion
}

// #endregion
