import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import {CountryCodeListPage} from "@app/common/country-codes/pages/country-code-list.page";
import {StateCodeListPage} from "@app/common/state-codes/pages/state-code-list.page";
import {DepartmentListPage} from "@app/common/departments/pages/department-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {path: 'country-codes', data: { breadcrumb: 'Country Codes List' }, component: CountryCodeListPage},
        {path: 'state-codes', data: { breadcrumb: 'State Codes List' }, component: StateCodeListPage},
        {path: 'departments', data: { breadcrumb: 'Department List' }, component: DepartmentListPage},
    ])],
    exports: [RouterModule]
})
export class CommonRoutingModule { }
