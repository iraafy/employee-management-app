//#region IMPORT

import { Pipe, PipeTransform } from "@angular/core";

//#endregion


//#region PIPE

@Pipe
(
	{
		name: "convertToDateView",
		standalone: false
	}
)

//#endregion


//#region CLASS

export class ConvertToDateView implements PipeTransform
{
	//#region FUNCTION

	transform(value: unknown): unknown
	{
		if (value == null || value === undefined)
		{
			return "-";
		}
		else
		{
			const dateDate: Date = new Date(value as string);

			let stringDate: string = (dateDate.getDate()).toString();

			if (stringDate.length === 1)
			{
				stringDate = `0${stringDate}`;
			}
			else
			{

			}

			let stringMonth: string = (dateDate.getMonth() + 1).toString();

			if (stringMonth.length === 1)
			{
				stringMonth = `0${stringMonth}`;
			}
			else
			{

			}

			return `${stringDate}/${stringMonth}/${dateDate.getFullYear()}`;
		}
	}

	//#endregion
}

//#endregion


//#region PIPE

@Pipe
(
	{
		name: "currencyValue",
		standalone: false	
	}
)

//#endregion


//#region CLASS

export class CurrencyValue implements PipeTransform
{
	//#region FUNCTION

	transform(numberValue?: any): string
	{
		const stringNumberValue = String(numberValue)[0];

		if (numberValue == null || numberValue === undefined)
		{
			return "0";
		}
		else if(stringNumberValue === "0")
		{
			return numberValue;
		}
		else
		{
			numberValue = numberValue.toLocaleString(["ban", "id"], {
				minimumFractionDigits: 2,
				maximumFractionDigits: 2
			});

			return "Rp. "+ numberValue;
		}
	}

	//#endregion

}