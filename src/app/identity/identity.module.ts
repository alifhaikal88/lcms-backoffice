import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {IdentityService} from '@app/services/identity.service';
import {UserEffects} from '@app/identity/users/state/user.effect';
import {UserListPage} from '@app/identity/users/pages/user-list.page';
import {UserDetailPage} from '@app/identity/users/pages/user-detail.page';
import {FEATURE_NAME, reducers} from '@app/identity/identity.state';
import {UserEditorDialog} from '@app/identity/users/components/user-editor.dialog';
import {StaffListPage} from '@app/identity/staffs/pages/staff-list.page';
import {StaffDetailPage} from '@app/identity/staffs/pages/staff-detail.page';
import {StaffAutocomplete} from '@app/identity/staffs/components/staff.autocomplete';
import {StaffEditorDialog} from '@app/identity/staffs/components/staff-editor.dialog';
import {StaffEffects} from '@app/identity/staffs/state/staff.effect';
import {StaffPasswordResetterDialog} from "@app/identity/staffs/components/staff-password-resetter.dialog";
import {IdentityRoutingModule} from "@app/identity/identity.route";

@NgModule({
    imports: [
        SharedModule,
        IdentityRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            UserEffects,
            StaffEffects,
        ]),
        CommonModule,
    ],
    declarations: [
        UserEditorDialog,
        UserListPage,
        UserDetailPage,
        StaffListPage,
        StaffDetailPage,
        StaffAutocomplete,
        StaffEditorDialog,
        StaffPasswordResetterDialog
    ],
    exports: [
        StaffAutocomplete,
    ],
    providers: [
        IdentityService
    ]
})
export class IdentityModule {
    constructor() {
    }
}
