import {NgModule} from '@angular/core';
import {CommonService} from '@app/services/common.service';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CountryCodeEffects} from '@app/common/country-codes/store/country-code.effect';
import {StateCodeEffects} from '@app/common/state-codes/store/state-code.effect';
import {CountryCodeAutocomplete} from '@app/common/country-codes/components/country-code.autocomplete';
import {CountryCodeListPage} from '@app/common/country-codes/pages/country-code-list.page';
import {CountryCodeLookup} from '@app/common/country-codes/components/country-code.lookup';
import {StateCodeLookup} from '@app/common/state-codes/components/state-code.lookup';
import {StateCodeAutocomplete} from '@app/common/state-codes/components/state-code.autocomplete';
import {StateCodeListPage} from '@app/common/state-codes/pages/state-code-list.page';
import {FEATURE_NAME, reducers} from '@app/common/common.state';
import {CountryCodeEditorDialog} from '@app/common/country-codes/components/country-code-editor.dialog';
import {StateCodeEditorDialog} from '@app/common/state-codes/components/state-code-editor.dialog';
import {CommonRoutingModule} from "@app/common/common.route";
import {DepartmentEffects} from "@app/common/departments/store/department.effect";
import {DepartmentEditorDialog} from "@app/common/departments/components/department-editor.dialog";
import {DepartmentLookup} from "@app/common/departments/components/department.lookup";
import {DepartmentListPage} from "@app/common/departments/pages/department-list.page";
import {DepartmentAutocomplete} from "@app/common/departments/components/department.autocomplete";
import {BankCodeEffects} from "@app/common/bank-codes/store/bank-code.effect";
import {BankCodeListPage} from "@app/common/bank-codes/pages/bank-code-list.page";
import {BankCodeEditorDialog} from "@app/common/bank-codes/components/bank-code-editor.dialog";
import {BankCodeAutocomplete} from "@app/common/bank-codes/components/bank-code.autocomplete";
import {BankCodeLookup} from "@app/common/bank-codes/components/bank-code.lookup";
import {AccountCodeEffects} from "@app/common/account-codes/store/account-code.effect";
import {AccountCodeListPage} from "@app/common/account-codes/pages/account-code-list.page";
import {AccountCodeLookup} from "@app/common/account-codes/components/account-code.lookup";
import {AccountCodeEditorDialog} from "@app/common/account-codes/components/account-code-editor.dialog";
import {AccountCodeAutocomplete} from "@app/common/account-codes/components/account-code.autocomplete";
import {BusinessMonthEffects} from "@app/common/business-months/store/business-month.effect";
import {BusinessMonthAutocomplete} from "@app/common/business-months/components/business-month.autocomplete";
import {BusinessMonthListPage} from "@app/common/business-months/pages/business-month-list.page";
import {BusinessYearAutocomplete} from "@app/common/business-years/components/business-year.autocomplete";
import {BusinessYearListPage} from "@app/common/business-years/pages/business-year-list.page";
import {BusinessYearEffects} from "@app/common/business-years/store/business-year.effect";
import {BusinessYearDetailPage} from "@app/common/business-years/pages/business-year-detail.page";
import {PositionCodeEffects} from "@app/common/position-codes/store/position-code.effect";
import {PositionCodeListPage} from "@app/common/position-codes/pages/position-code-list.page";
import {PositionCodeAutocomplete} from "@app/common/position-codes/components/position-code.autocomplete";
import {PositionCodeLookup} from "@app/common/position-codes/components/position-code.lookup";
import {PositionCodeEditorDialog} from "@app/common/position-codes/components/position-code-editor.dialog";

@NgModule({
    imports: [
        SharedModule,
        CommonRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            CountryCodeEffects,
            StateCodeEffects,
            BankCodeEffects,
            AccountCodeEffects,
            DepartmentEffects,
            PositionCodeEffects,
            BusinessYearEffects,
            BusinessMonthEffects,
        ])
    ],
    declarations: [
        // country code
        CountryCodeAutocomplete,
        CountryCodeListPage,
        CountryCodeLookup,
        CountryCodeEditorDialog,
        // state code
        StateCodeAutocomplete,
        StateCodeListPage,
        StateCodeLookup,
        StateCodeEditorDialog,
        // bank code
        BankCodeAutocomplete,
        BankCodeListPage,
        BankCodeLookup,
        BankCodeEditorDialog,
        // account code
        AccountCodeAutocomplete,
        AccountCodeListPage,
        AccountCodeLookup,
        AccountCodeEditorDialog,
        // department
        DepartmentAutocomplete,
        DepartmentListPage,
        DepartmentLookup,
        DepartmentEditorDialog,
        // position code
        PositionCodeAutocomplete,
        PositionCodeListPage,
        PositionCodeLookup,
        PositionCodeEditorDialog,
        // business year
        BusinessYearAutocomplete,
        BusinessYearListPage,
        BusinessYearDetailPage,
        // business month
        BusinessMonthAutocomplete,
        BusinessMonthListPage,
    ],
    exports: [
        BankCodeAutocomplete,
        CountryCodeAutocomplete,
        CountryCodeLookup,
        StateCodeAutocomplete,
        StateCodeLookup,
        DepartmentAutocomplete,
        DepartmentLookup,
        BusinessYearAutocomplete,
        BusinessMonthAutocomplete,
        AccountCodeAutocomplete,
        AccountCodeLookup,
    ],
    providers: [
        CommonService,
    ]
})

export class CommonModule {
    constructor() {
    }
}
