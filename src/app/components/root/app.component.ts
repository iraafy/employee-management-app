//#region IMPORT

import { Component } from "@angular/core";

//#endregion


//#region COMPONENT

@Component
	(
		{
			selector: "app-root",
			standalone: false,
			templateUrl: "./app.component.html",
			styleUrls: ["./app.component.sass"]
		}
	)

//#endregion


//#region CLASS

export class AppComponent
{
	title = "Employee Management App";
}

//#endregion