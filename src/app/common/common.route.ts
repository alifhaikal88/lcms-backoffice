import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {CountryCodeListPage} from "@app/common/country-codes/pages/country-code-list.page";
import {StateCodeListPage} from "@app/common/state-codes/pages/state-code-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {path: 'country-codes', component: CountryCodeListPage},
        {path: 'state-codes', component: StateCodeListPage},
    ])],
    exports: [RouterModule]
})
export class CommonRoutingModule { }
