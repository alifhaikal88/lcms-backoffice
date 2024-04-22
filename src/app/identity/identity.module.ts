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
import {
    UserOnboardingApplicationEffects
} from "@app/identity/user-onboarding-applications/store/user-onboarding-application.effect";
import {GroupEffects} from "@app/identity/groups/store/group.effect";
import {GroupEditorDialog} from "@app/identity/groups/components/group-editor.dialog";
import {GroupListPage} from "@app/identity/groups/pages/group-list.page";
import {GroupDetailPage} from "@app/identity/groups/pages/group-detail.page";
import {GroupLookup} from "@app/identity/groups/components/group-lookup.component";
import {
    UserOnboardingApplicationEditorDialog
} from "@app/identity/user-onboarding-applications/components/user-onboarding-application-editor.dialog";
import {
    UserOnboardingApplicationSidebar
} from "@app/identity/user-onboarding-applications/components/user-onboarding-application.sidebar";
import {
    UserOnboardingApplicationArchivedRecordPage
} from "@app/identity/user-onboarding-applications/pages/inbox/user-onboarding-application-archived-record.page";
import {
    UserOnboardingApplicationPooledTaskPage
} from "@app/identity/user-onboarding-applications/pages/inbox/user-onboarding-application-pooled-task.page";
import {
    UserOnboardingApplicationAssignedTaskPage
} from "@app/identity/user-onboarding-applications/pages/inbox/user-onboarding-application-assigned-task.page";
import {
    UserOnboardingApplicationInboxPage
} from "@app/identity/user-onboarding-applications/pages/inbox/user-onboarding-application-inbox.page";
import {
    UserTransferApplicationEditorDialog
} from "@app/identity/user-transfer-applications/components/user-transfer-application-editor.dialog";
import {
    UserTransferApplicationSidebar
} from "@app/identity/user-transfer-applications/components/user-transfer-application.sidebar";
import {
    UserTransferApplicationInboxPage
} from "@app/identity/user-transfer-applications/pages/inbox/user-transfer-application-inbox.page";
import {
    UserTransferApplicationArchivedRecordPage
} from "@app/identity/user-transfer-applications/pages/inbox/user-transfer-application-archived-record.page";
import {
    UserTransferApplicationAssignedTaskPage
} from "@app/identity/user-transfer-applications/pages/inbox/user-transfer-application-assigned-task.page";
import {
    UserTransferApplicationPooledTaskPage
} from "@app/identity/user-transfer-applications/pages/inbox/user-transfer-application-pooled-task.page";
import {
    UserOnboardingApplicationTaskStarterPage
} from "@app/identity/user-onboarding-applications/pages/workflow/user-onboarding-application-task-starter.page";
import {
    UserTransferApplicationTaskStarterPage
} from "@app/identity/user-transfer-applications/pages/workflow/user-transfer-application-task-starter.page";
import {UserLookup} from "@app/identity/users/components/user-lookup.component";
import {
    UserTransferApplicationEffects
} from "@app/identity/user-transfer-applications/store/user-transfer-application.effect";
import {
    UserOnboardingApplicationTaskDetailPage
} from "@app/identity/user-onboarding-applications/pages/workflow/user-onboarding-application-task-detail.page";
import {
    UserTransferApplicationTaskDetailPage
} from "@app/identity/user-transfer-applications/pages/workflow/user-transfer-application-task-detail.page";
import {
    UserTransferApplicationWorkflowPage
} from "@app/identity/user-transfer-applications/pages/workflow/user-transfer-application-workflow.page";
import {
    UserOnboardingApplicationWorkflowPage
} from "@app/identity/user-onboarding-applications/pages/workflow/user-onboarding-application-workflow.page";
import {
    UserOnboardingApplicationDraftPage
} from "@app/identity/user-onboarding-applications/pages/workflow/user-onboarding-application-draft.page";
import {
    UserTransferApplicationDraftPage
} from "@app/identity/user-transfer-applications/pages/workflow/user-transfer-application-draft.page";
import {
    UserOnboardingApplicationTaskPage
} from "@app/identity/user-onboarding-applications/pages/workflow/user-onboarding-application-task.page";
import {
    UserTransferApplicationTaskPage
} from "@app/identity/user-transfer-applications/pages/workflow/user-transfer-application-task.page";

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
            UserOnboardingApplicationEffects,
            UserTransferApplicationEffects,
        ]),
    ],
    declarations: [
        // user
        UserEditorDialog,
        UserLookup,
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
        // user onboarding
        UserOnboardingApplicationEditorDialog,
        UserOnboardingApplicationSidebar,
        UserOnboardingApplicationTaskStarterPage,
        UserOnboardingApplicationInboxPage,
        UserOnboardingApplicationAssignedTaskPage,
        UserOnboardingApplicationPooledTaskPage,
        UserOnboardingApplicationArchivedRecordPage,
        UserOnboardingApplicationWorkflowPage,
        UserOnboardingApplicationTaskPage,
        UserOnboardingApplicationTaskDetailPage,
        UserOnboardingApplicationDraftPage,
        // user transfer
        UserTransferApplicationEditorDialog,
        UserTransferApplicationSidebar,
        UserTransferApplicationTaskStarterPage,
        UserTransferApplicationInboxPage,
        UserTransferApplicationAssignedTaskPage,
        UserTransferApplicationPooledTaskPage,
        UserTransferApplicationArchivedRecordPage,
        UserTransferApplicationWorkflowPage,
        UserTransferApplicationTaskPage,
        UserTransferApplicationTaskDetailPage,
        UserTransferApplicationDraftPage,

    ],
    exports: [
        UserLookup,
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
