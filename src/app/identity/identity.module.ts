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
import {UserApplicationEffects} from "@app/identity/user-applications/store/user-application.effect";
import {UserApplicationEditorDialog} from "@app/identity/user-applications/components/user-application-editor.dialog";
import {UserApplicationRecordDetailPage} from "@app/identity/user-applications/pages/user-application-record-detail.page";
import {UserApplicationRecordListPage} from "@app/identity/user-applications/pages/user-application-record-list.page";
import {UserApplicationAssignedTaskPage} from "@app/identity/user-applications/pages/workflow/user-application-assigned-task.page";
import {UserApplicationTaskDetailPage} from "@app/identity/user-applications/pages/workflow/user-application-task-detail.page";
import {UserApplicationDraftPage} from "@app/identity/user-applications/pages/workflow/user-application-draft.page";
import {UserApplicationWorkflowPage} from "@app/identity/user-applications/pages/workflow/user-application-workflow.page";
import {UserApplicationPage} from "@app/identity/user-applications/pages/workflow/user-application.page";
import {UserApplicationTaskNewPage} from "@app/identity/user-applications/pages/workflow/user-application-task-new.page";
import {UserApplicationNewPage} from "@app/identity/user-applications/pages/workflow/user-application-new.page";
import {UserApplicationPooledTaskPage} from "@app/identity/user-applications/pages/workflow/user-application-pooled-task.page";
import {GroupEffects} from "@app/identity/groups/state/group.effect";
import {GroupEditorDialog} from "@app/identity/groups/components/group-editor.dialog";
import {GroupListPage} from "@app/identity/groups/pages/group-list.page";
import {GroupDetailPage} from "@app/identity/groups/pages/group-detail.page";
import {GroupLookup} from "@app/identity/groups/components/group-lookup.component";

@NgModule({
    imports: [
        SharedModule,
        IdentityRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            UserEffects,
            GroupEffects,
            StaffEffects,
            UserApplicationEffects,
        ]),
        CommonModule,
    ],
    declarations: [
        UserEditorDialog,
        UserListPage,
        UserDetailPage,
        GroupEditorDialog,
        GroupListPage,
        GroupDetailPage,
        GroupLookup,
        StaffListPage,
        StaffDetailPage,
        StaffAutocomplete,
        StaffEditorDialog,
        StaffPasswordResetterDialog,
        UserApplicationPage,
        UserApplicationNewPage,
        UserApplicationTaskNewPage,
        UserApplicationAssignedTaskPage,
        UserApplicationPooledTaskPage,
        UserApplicationDraftPage,
        UserApplicationTaskDetailPage,
        UserApplicationWorkflowPage,
        UserApplicationRecordListPage,
        UserApplicationRecordDetailPage,
        UserApplicationEditorDialog,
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
