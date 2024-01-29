import {NgModule} from '@angular/core';
import {CommonService} from '@app/services/common.service';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CountryCodeEffect} from '@app/common/country-codes/state/country-code.effect';
import {StateCodeEffect} from '@app/common/state-codes/state/state-code.effect';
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
import {BreadcrumbService} from "@app/services/breadcrumb.service";
import {DepartmentEffect} from "@app/common/departments/state/department.effect";
import {DepartmentEditorDialog} from "@app/common/departments/components/department-editor.dialog";
import {DepartmentLookup} from "@app/common/departments/components/department.lookup";
import {DepartmentListPage} from "@app/common/departments/pages/department-list.page";
import {DepartmentAutocomplete} from "@app/common/departments/components/department.autocomplete";

@NgModule({
    imports: [
        SharedModule,
        CommonRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            CountryCodeEffect,
            StateCodeEffect,
            DepartmentEffect,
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
        BreadcrumbService
    ]
})

export class CommonModule {
    constructor() {
    }
}
