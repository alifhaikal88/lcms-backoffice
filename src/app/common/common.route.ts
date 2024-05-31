import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {CountryCodeListPage} from "@app/common/country-codes/pages/country-code-list.page";
import {StateCodeListPage} from "@app/common/state-codes/pages/state-code-list.page";
import {DepartmentListPage} from "@app/common/departments/pages/department-list.page";
import {BankCodeListPage} from "@app/common/bank-codes/pages/bank-code-list.page";
import {AccountCodeListPage} from "@app/common/account-codes/pages/account-code-list.page";
import {BusinessMonthListPage} from "@app/common/business-months/pages/business-month-list.page";
import {BusinessYearListPage} from "@app/common/business-years/pages/business-year-list.page";
import {BusinessYearDetailPage} from "@app/common/business-years/pages/business-year-detail.page";
import {PositionCodeListPage} from "@app/common/position-codes/pages/position-code-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'country-codes',
            data: {breadcrumb: 'Country Code List'},
            component: CountryCodeListPage
        },
        {
            path: 'state-codes',
            data: {breadcrumb: 'State Code List'},
            component: StateCodeListPage
        },
        {
            path: 'bank-codes',
            data: {breadcrumb: 'Bank Code List'},
            component: BankCodeListPage
        },
        {
            path: 'account-codes',
            data: {breadcrumb: 'Account Code List'},
            component: AccountCodeListPage
        },
        {
            path: 'departments',
            data: {breadcrumb: 'Department List'},
            component: DepartmentListPage
        },
        {
            path: 'position-codes',
            data: {breadcrumb: 'Position Code List'},
            component: PositionCodeListPage
        },
        {
            path: 'business-years',
            data: {breadcrumb: 'Business Year List'},
            component: BusinessYearListPage
        },
        {
            path: 'business-years/:code',
            data: {breadcrumb: 'Business Year Detail'},
            component: BusinessYearDetailPage
        },
        {
            path: 'business-months',
            data: {breadcrumb: 'Business Month List'},
            component: BusinessMonthListPage
        },
    ])],
    exports: [RouterModule]
})
export class CommonRoutingModule {
}
