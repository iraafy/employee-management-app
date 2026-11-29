//#region IMPORT

import { NgModule } from "@angular/core";
import { ConvertToDateView, CurrencyValue } from "./converter.pipe";

//#endregion


//#region MODULE

@NgModule
(
	{
		declarations:
		[
			ConvertToDateView,
			CurrencyValue
		],
		exports:
		[
			ConvertToDateView,
			CurrencyValue
		]
	}
)

//#endregion


//#region CLASS

export class PipeModule { }

//#endregion