//#region IMPORT


//#endregion


//#region CLASS

export class EmployeeModel
{
	//#region ATTRIBUTE

	id?: number;
	username?: string;
	firstName?: string;
	lastName?: string;
	email?: string;
	birthDate?: Date;
	basicSalary?: number;
	status?: string;
	group?: string;
	description?: Date;

	validationMessege?: string;

	//#endregion


	//#region CONSTRUCTOR

	constructor()
	{

	}

	//#endregion


	//#region SETTER


	//#endregion


	//#region GETTER


	//#endregion


	//#region VALIDATION

	public validateEmployee(): boolean
	{
		this.validationMessege = "";

		if (this.username === undefined || this.username === null || this.username.trim() === '')
		{
			this.validationMessege = "Username can't be empty";
		}
		else if (this.firstName === undefined || this.firstName === null || this.firstName.trim() === '')
		{
			this.validationMessege = "First name can't be empty";
		}
		else if (this.lastName === undefined || this.lastName === null || this.lastName.trim() === '')
		{
			this.validationMessege = "Last name can't be empty";
		}
		else if (this.email === undefined || this.email === null || this.email.trim() === '')
		{
			this.validationMessege = "Email can't be empty";
		}
		else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email))
		{
			this.validationMessege = 'Please enter a valid email';
		}
		else if (this.birthDate === undefined || this.birthDate === null)
		{
			this.validationMessege = "Birth date can't be empty";
		}
		else if (new Date(this.birthDate) > new Date())
		{
			this.validationMessege = 'Maximum birthday is today';
		}
		else if (this.basicSalary === undefined || this.basicSalary === null)
		{
			this.validationMessege = "Basic salary can't be empty";
		}
		else if (Number(this.basicSalary) < 0)
		{
			this.validationMessege = 'Basic salary cannot be negative';
		}
		else if (this.status === undefined || this.status === null || this.status === '')
		{
			this.validationMessege = "Status can't be empty";
		}
		else if (this.group === undefined || this.group === null || this.group === '')
		{
			this.validationMessege = "Group can't be empty";
		}
		else if (this.description === undefined || this.description === null)
		{
			this.validationMessege = "Description can't be empty";
		}
		else
		{
			this.validationMessege = '';
			return true;
		}

		return false;
	}

	//#endregion


	//#region CHECK


	//#endregion


	//#region CLEAR


	//#endregion


	//#region CLEAN


	//#endregion
}

//#endregion