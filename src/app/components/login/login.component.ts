//#region IMPORT

import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AppService } from '../../services/app.service';

//#endregion


//#region COMPONENT

@Component
(
	{
		selector: 'app-login',
		standalone: false,
		templateUrl: './login.component.html',
		styleUrl: './login.component.css'
	}
)

//#endregion


//#region CLASS

export class LoginComponent
{
	//#region ATTRIBUTE

	public _loginForm: FormGroup;

	public _stringErrorMessage: string;

	//#endregion


	//#region CONSTRUCTOR

	constructor (private readonly _appService: AppService, private readonly router: Router)
	{
		
		this._stringErrorMessage = "";

		this._loginForm = new FormGroup
		(
			{
				username: new FormControl
				(
					'',
					[
						Validators.required
					]
				),
				password: new FormControl
				(
					'',
					[
						Validators.required
					]
				)
			}
		);
	}

	//#endregion
	
	
	//#region ONINIT

	ngOnInit(): void
	{
		this.checkIsAlreadyLoggedIn();
	}

	//#endregion
	
	
	//#region FUNCTION

	private checkIsAlreadyLoggedIn(): void
	{
		if (this._appService.isLoggedIn())
		{
			this.router.navigate(['/employees']);
		}
	}

	//#endregion


	//#region SUBMIT

	public onSubmit(): void
	{
		if (this._loginForm.invalid)
		{
			this._loginForm.markAllAsTouched();

			return;
		}

		const username = this._loginForm.get('username')?.value;
		const password = this._loginForm.get('password')?.value;

		const isSuccess = this._appService.login(username, password);

		if (isSuccess)
		{
			this.router.navigate(['/employees']);
		}
		else
		{
			this._stringErrorMessage = "Invalid username or password.";
		}
	}

	//#endregion
}

//#endregion