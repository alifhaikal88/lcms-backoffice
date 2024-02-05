import {NgModule} from '@angular/core';
import {CommonService} from '@app/services/common.service';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CountryCodeEffects} from '@app/common/country-codes/state/country-code.effect';
import {StateCodeEffects} from '@app/common/state-codes/state/state-code.effect';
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
import {DepartmentEffects} from "@app/common/departments/state/department.effect";
import {DepartmentEditorDialog} from "@app/common/departments/components/department-editor.dialog";
import {DepartmentLookup} from "@app/common/departments/components/department.lookup";
import {DepartmentListPage} from "@app/common/departments/pages/department-list.page";
import {DepartmentAutocomplete} from "@app/common/departments/components/department.autocomplete";
import {BankCodeEffects} from "@app/common/bank-codes/state/bank-code.effect";
import {BankCodeListPage} from "@app/common/bank-codes/pages/bank-code-list.page";
import {BankCodeEditorDialog} from "@app/common/bank-codes/components/bank-code-editor.dialog";
import {BankCodeAutocomplete} from "@app/common/bank-codes/components/bank-code.autocomplete";
import {BankCodeLookup} from "@app/common/bank-codes/components/bank-code.lookup";
import {UniversityCodeListPage} from "@app/common/university-codes/pages/university-code-list.page";
import {UniversityCodeEditorDialog} from "@app/common/university-codes/components/university-code-editor.dialog";
import {UniversityCodeLookup} from "@app/common/university-codes/components/university-code.lookup";
import {UniversityCodeEffects} from "@app/common/university-codes/state/university-code.effect";
import {UniversityCodeAutocomplete} from "@app/common/university-codes/components/university-code.autocomplete";
import {AccountCodeEffects} from "@app/common/account-codes/state/account-code.effect";
import {AccountCodeListPage} from "@app/common/account-codes/pages/account-code-list.page";
import {AccountCodeLookup} from "@app/common/account-codes/components/account-code.lookup";
import {AccountCodeEditorDialog} from "@app/common/account-codes/components/account-code-editor.dialog";
import {AccountCodeAutocomplete} from "@app/common/account-codes/components/account-code.autocomplete";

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
            UniversityCodeEffects,
            DepartmentEffects,
        ])
    ],
    declarations: [
        CountryCodeAutocomplete,
        CountryCodeListPage,
        CountryCodeLookup,
        CountryCodeEditorDialog,
        StateCodeAutocomplete,
        StateCodeListPage,
        StateCodeLookup,
        StateCodeEditorDialog,
        BankCodeAutocomplete,
        BankCodeListPage,
        BankCodeLookup,
        BankCodeEditorDialog,
        AccountCodeAutocomplete,
        AccountCodeListPage,
        AccountCodeLookup,
        AccountCodeEditorDialog,
        UniversityCodeAutocomplete,
        UniversityCodeListPage,
        UniversityCodeLookup,
        UniversityCodeEditorDialog,
        DepartmentAutocomplete,
        DepartmentListPage,
        DepartmentLookup,
        DepartmentEditorDialog,
    ],
    exports: [
        CountryCodeAutocomplete,
        CountryCodeListPage,
        CountryCodeLookup,
        StateCodeAutocomplete,
        StateCodeListPage,
        StateCodeLookup,
        DepartmentAutocomplete,
        DepartmentListPage,
        DepartmentLookup,
    ],
    providers: [
        CommonService,
    ]
})

export class CommonModule {
    constructor() {
    }
}
