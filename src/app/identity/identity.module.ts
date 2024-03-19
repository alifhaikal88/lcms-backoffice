import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {IdentityService} from '@app/services/identity.service';
import {UserEffects} from '@app/identity/users/store/user.effect';
import {UserListPage} from '@app/identity/users/pages/user-list.page';
import {UserDetailPage} from '@app/identity/users/pages/user-detail.page';
import {FEATURE_NAME, reducers} from '@app/identity/identity.state';
import {UserEditorDialog} from '@app/identity/users/components/user-editor.dialog';
import {StaffListPage} from '@app/identity/staffs/pages/staff-list.page';
import {StaffDetailPage} from '@app/identity/staffs/pages/staff-detail.page';
import {StaffAutocomplete} from '@app/identity/staffs/components/staff.autocomplete';
import {StaffEditorDialog} from '@app/identity/staffs/components/staff-editor.dialog';
import {StaffEffects} from '@app/identity/staffs/store/staff.effect';
import {StaffPasswordResetterDialog} from "@app/identity/staffs/components/staff-password-resetter.dialog";
import {IdentityRoutingModule} from "@app/identity/identity.route";
import {UserApplicationEffects} from "@app/identity/user-applications/store/user-application.effect";
import {GroupEffects} from "@app/identity/groups/store/group.effect";
import {GroupEditorDialog} from "@app/identity/groups/components/group-editor.dialog";
import {GroupListPage} from "@app/identity/groups/pages/group-list.page";
import {GroupDetailPage} from "@app/identity/groups/pages/group-detail.page";
import {GroupLookup} from "@app/identity/groups/components/group-lookup.component";
import {UserApplicationEditorDialog} from "@app/identity/user-applications/components/user-application-editor.dialog";
import {UserApplicationSidebar} from "@app/identity/user-applications/components/user-application.sidebar";
import {
    UserApplicationArchivedRecordPage
} from "@app/identity/user-applications/pages/inbox/user-application-archived-record.page";
import {
    UserApplicationPooledTaskPage
} from "@app/identity/user-applications/pages/inbox/user-application-pooled-task.page";
import {
    UserApplicationAssignedTaskPage
} from "@app/identity/user-applications/pages/inbox/user-application-assigned-task.page";
import {UserApplicationInboxPage} from "@app/identity/user-applications/pages/inbox/user-application-inbox.page";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        IdentityRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            UserEffects,
            GroupEffects,
            StaffEffects,
            UserApplicationEffects,
        ]),
    ],
    declarations: [
        // user
        UserEditorDialog,
        UserListPage,
        UserDetailPage,
        // group
        GroupEditorDialog,
        GroupListPage,
        GroupDetailPage,
        GroupLookup,
        // staff
        StaffListPage,
        StaffDetailPage,
        StaffAutocomplete,
        StaffEditorDialog,
        StaffPasswordResetterDialog,
        // user application
        UserApplicationEditorDialog,
        UserApplicationSidebar,
        UserApplicationInboxPage,
        UserApplicationAssignedTaskPage,
        UserApplicationPooledTaskPage,
        UserApplicationArchivedRecordPage,
    ],
    exports: [
        StaffAutocomplete,
        GroupLookup,
    ],
    providers: [
        IdentityService
    ]
})
export class IdentityModule {
    constructor() {
    }
}
