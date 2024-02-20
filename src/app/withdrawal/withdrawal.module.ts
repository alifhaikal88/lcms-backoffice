import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from "@app/services/withdrawal.service";
import {HajjWithdrawalEffects} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.effect";
import {HajjWithdrawalDocumentUploaderDialog} from "@app/withdrawal/hajj-withdrawals/components/hajj-withdrawal-document-uploader.dialog";
import {HajjWithdrawalPooledTaskPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-pooled-task.page";
import {HajjWithdrawalWorkflowPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-workflow.page";
import {HajjWithdrawalPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal.page";
import {HajjWithdrawalNewPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-new.page";
import {HajjWithdrawalTaskNewPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-task-new.page";
import {HajjWithdrawalRecordListPage} from "@app/withdrawal/hajj-withdrawals/pages/hajj-withdrawal-record-list.page";
import {HajjWithdrawalDraftPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-draft.page";
import {HajjWithdrawalRecordDetailPage} from "@app/withdrawal/hajj-withdrawals/pages/hajj-withdrawal-record-detail.page";
import {HajjWithdrawalAssignedTaskPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-assigned-task.page";
import {HajjWithdrawalTaskDetailPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-task-detail.page";
import {HajjWithdrawalEditorDialog} from "@app/withdrawal/hajj-withdrawals/components/hajj-withdrawal-editor.dialog";
import {WithdrawalRoutingModule} from "@app/withdrawal/withdrawal.route";
import {ProgramEffects} from "@app/withdrawal/programs/state/program.effect";
import {ProgramAutocomplete} from "@app/withdrawal/programs/components/program.autocomplete";
import {ProgramListPage} from "@app/withdrawal/programs/pages/program-list.page";
import {
    ContributorRevisionItemEditorDialog
} from "@app/registry/contributor-revisions/components/contributor-revision-item-editor.dialog";
import {
    ContributorRevisionTypeSelect
} from "@app/registry/contributor-revisions/components/contributor-revision-type.select";
import {
    ContributorRevisionInboxPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-inbox.page";
import {
    ContributorRevisionWorkflowPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-workflow.page";
import {ContributorRevisionSidebar} from "@app/registry/contributor-revisions/components/contributor-revision.sidebar";
import {
    ContributorRevisionAssignedTaskPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-assigned-task.page";
import {
    ContributorRevisionPooledTaskPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-pooled-task.page";
import {
    ContributorRevisionArchivedRecordPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-archived-record.page";
import {ContributorRevisionPage} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision.page";
import {
    ContributorRevisionTaskPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-task.page";
import {
    ContributorRevisionTaskStarterPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-task-starter.page";
import {
    ContributorRevisionDraftPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-draft.page";
import {
    ContributorRevisionTaskDetailPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-task-detail.page";
import {
    ContributorRevisionRecordDetailPage
} from "@app/registry/contributor-revisions/pages/contributor-revision-record-detail.page";
import {
    ContributorRevisionEditorDialog
} from "@app/registry/contributor-revisions/components/contributor-revision-editor.dialog";
import {ProgramWithdrawalSidebar} from "@app/withdrawal/program-withdrawals/components/program-withdrawal.sidebar";
import {
    ProgramWithdrawalAssignedTaskPage
} from "@app/withdrawal/program-withdrawals/pages/inbox/program-withdrawal-assigned-task.page";
import {
    ProgramWithdrawalPooledTaskPage
} from "@app/withdrawal/program-withdrawals/pages/inbox/program-withdrawal-pooled-task.page";
import {
    ProgramWithdrawalWorkflowPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-workflow.page";
import {
    ProgramWithdrawalInboxPage
} from "@app/withdrawal/program-withdrawals/pages/inbox/program-withdrawal-inbox.page";
import {
    ProgramWithdrawalArchivedRecordPage
} from "@app/withdrawal/program-withdrawals/pages/inbox/program-withdrawal-archived-record.page";
import {ProgramWithdrawalPage} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal.page";
import {
    ProgramWithdrawalTaskPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-task.page";
import {
    ProgramWithdrawalTaskStarterPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-task-starter.page";
import {
    ProgramWithdrawalDraftPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-draft.page";
import {
    ProgramWithdrawalTaskDetailPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-task-detail.page";
import {
    ProgramWithdrawalEditorDialog
} from "@app/withdrawal/program-withdrawals/components/program-withdrawal-editor.dialog";
import {ProgramWithdrawalEffects} from "@app/withdrawal/program-withdrawals/store/program-withdrawal.effect";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        WithdrawalRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ProgramEffects,
            ProgramWithdrawalEffects,
            HajjWithdrawalEffects,

        ]),
    ],
    declarations: [
        // program
        ProgramAutocomplete,
        ProgramListPage,
        // program withdrawal
        ProgramWithdrawalInboxPage,
        ProgramWithdrawalWorkflowPage,
        ProgramWithdrawalSidebar,
        ProgramWithdrawalAssignedTaskPage,
        ProgramWithdrawalPooledTaskPage,
        ProgramWithdrawalArchivedRecordPage,
        ProgramWithdrawalPage,
        ProgramWithdrawalTaskPage,
        ProgramWithdrawalTaskStarterPage,
        ProgramWithdrawalDraftPage,
        ProgramWithdrawalTaskDetailPage,
        ProgramWithdrawalWorkflowPage,
        ProgramWithdrawalEditorDialog,

        // hajj withdrawal
        HajjWithdrawalPage,
        HajjWithdrawalNewPage,
        HajjWithdrawalTaskNewPage,
        HajjWithdrawalAssignedTaskPage,
        HajjWithdrawalPooledTaskPage,
        HajjWithdrawalDraftPage,
        HajjWithdrawalTaskDetailPage,
        HajjWithdrawalWorkflowPage,
        HajjWithdrawalRecordListPage,
        HajjWithdrawalRecordDetailPage,
        HajjWithdrawalEditorDialog,
        HajjWithdrawalDocumentUploaderDialog
    ],
    exports: [],
    providers: [
        WithdrawalService
    ]
})
export class WithdrawalModule {
    constructor() {
    }
}
