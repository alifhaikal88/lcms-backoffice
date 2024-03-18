import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/withdrawal/withdrawal.state';
import {WithdrawalService} from "@app/services/withdrawal.service";
import {
    EducationWithdrawalWorkflowPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-workflow.page";
import {EducationWithdrawalPage} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal.page";
import {
    EducationWithdrawalDraftPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-draft.page";
import {
    EducationWithdrawalTaskDetailPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-task-detail.page";
import {
    EducationWithdrawalEditorDialog
} from "@app/withdrawal/education-withdrawals/components/education-withdrawal-editor.dialog";
import {WithdrawalRoutingModule} from "@app/withdrawal/withdrawal.route";
import {ProgramEffects} from "@app/withdrawal/programs/state/program.effect";
import {ProgramAutocomplete} from "@app/withdrawal/programs/components/program.autocomplete";
import {ProgramListPage} from "@app/withdrawal/programs/pages/program-list.page";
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
import {
    ProgramWithdrawalRegisterPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-register.page";
import {
    ProgramWithdrawalCheckPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-check.page";
import {WithdrawalBudgetEffects} from "@app/withdrawal/withdrawal-budgets/state/withdrawal-budget.effect";
import {WithdrawalBudgetListPage} from "@app/withdrawal/withdrawal-budgets/pages/withdrawal-budget-list.page";
import {WithdrawalBudgetDetailPage} from "@app/withdrawal/withdrawal-budgets/pages/withdrawal-budget-detail.page";
import {
    WithdrawalBudgetEditorDialog
} from "@app/withdrawal/withdrawal-budgets/components/withdrawal-budget-editor.dialog";
import {
    ProgramWithdrawalDocumentTable
} from "@app/withdrawal/program-withdrawals/components/program-withdrawal-document.table";
import {WithdrawalSourcePipe} from "@app/shared/pipes/withdrawal-source.pipe";
import {WithdrawalSourceSelect} from "@app/withdrawal/withdrawals/components/withdrawal-source.select";
import {
    ProgramWithdrawalDocumentChecklistTable
} from "@app/withdrawal/program-withdrawals/components/program-withdrawal-document-checklist.table";
import {WithdrawalChecklistEffects} from "@app/withdrawal/withdrawal-checklists/state/withdrawal-checklist.effect";
import {WithdrawalChecklistListPage} from "@app/withdrawal/withdrawal-checklists/pages/withdrawal-checklist-list.page";
import {
    WithdrawalChecklistEditorDialog
} from "@app/withdrawal/withdrawal-checklists/components/withdrawal-checklist-editor.dialog";
import {
    EducationWithdrawalDocumentTable
} from "@app/withdrawal/education-withdrawals/components/education-withdrawal-document.table";
import {
    EducationWithdrawalDocumentChecklistTable
} from "@app/withdrawal/education-withdrawals/components/education-withdrawal-document-checklist.table";
import {
    EducationWithdrawalInboxPage
} from "@app/withdrawal/education-withdrawals/pages/inbox/education-withdrawal-inbox.page";
import {
    EducationWithdrawalSidebar
} from "@app/withdrawal/education-withdrawals/components/education-withdrawal.sidebar";
import {
    EducationWithdrawalArchivedRecordPage
} from "@app/withdrawal/education-withdrawals/pages/inbox/education-withdrawal-archived-record.page";
import {
    EducationWithdrawalTaskPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-task.page";
import {
    EducationWithdrawalTaskStarterPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-task-starter.page";
import {
    EducationWithdrawalAssignedTaskPage
} from "@app/withdrawal/education-withdrawals/pages/inbox/education-withdrawal-assigned-task.page";
import {
    EducationWithdrawalPooledTaskPage
} from "@app/withdrawal/education-withdrawals/pages/inbox/education-withdrawal-pooled-task.page";
import {
    HajjWithdrawalDocumentChecklistTable
} from "@app/withdrawal/hajj-withdrawals/components/hajj-withdrawal-document-checklist.table";
import {HajjWithdrawalDocumentTable} from "@app/withdrawal/hajj-withdrawals/components/hajj-withdrawal-document.table";
import {HajjWithdrawalInboxPage} from "@app/withdrawal/hajj-withdrawals/pages/inbox/hajj-withdrawal-inbox.page";
import {
    HajjWithdrawalWorkflowPage
} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-workflow.page";
import {HajjWithdrawalSidebar} from "@app/withdrawal/hajj-withdrawals/components/hajj-withdrawal.sidebar";
import {
    HajjWithdrawalAssignedTaskPage
} from "@app/withdrawal/hajj-withdrawals/pages/inbox/hajj-withdrawal-assigned-task.page";
import {
    HajjWithdrawalPooledTaskPage
} from "@app/withdrawal/hajj-withdrawals/pages/inbox/hajj-withdrawal-pooled-task.page";
import {
    HajjWithdrawalArchivedRecordPage
} from "@app/withdrawal/hajj-withdrawals/pages/inbox/hajj-withdrawal-archived-record.page";
import {HajjWithdrawalPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal.page";
import {HajjWithdrawalTaskPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-task.page";
import {
    HajjWithdrawalTaskStarterPage
} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-task-starter.page";
import {HajjWithdrawalDraftPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-draft.page";
import {
    HajjWithdrawalTaskDetailPage
} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-task-detail.page";
import {HajjWithdrawalEditorDialog} from "@app/withdrawal/hajj-withdrawals/components/hajj-withdrawal-editor.dialog";
import {EducationWithdrawalEffects} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.effect";
import {HajjWithdrawalEffects} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.effect";
import {HousingWithdrawalEffects} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.effect";
import {
    HousingWithdrawalDocumentTable
} from "@app/withdrawal/housing-withdrawals/components/housing-withdrawal-document.table";
import {
    HousingWithdrawalDocumentChecklistTable
} from "@app/withdrawal/housing-withdrawals/components/housing-withdrawal-document-checklist.table";
import {
    HousingWithdrawalInboxPage
} from "@app/withdrawal/housing-withdrawals/pages/inbox/housing-withdrawal-inbox.page";
import {
    HousingWithdrawalWorkflowPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-workflow.page";
import {HousingWithdrawalSidebar} from "@app/withdrawal/housing-withdrawals/components/housing-withdrawal.sidebar";
import {
    HousingWithdrawalAssignedTaskPage
} from "@app/withdrawal/housing-withdrawals/pages/inbox/housing-withdrawal-assigned-task.page";
import {
    HousingWithdrawalPooledTaskPage
} from "@app/withdrawal/housing-withdrawals/pages/inbox/housing-withdrawal-pooled-task.page";
import {
    HousingWithdrawalArchivedRecordPage
} from "@app/withdrawal/housing-withdrawals/pages/inbox/housing-withdrawal-archived-record.page";
import {HousingWithdrawalPage} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal.page";
import {
    HousingWithdrawalTaskPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-task.page";
import {
    HousingWithdrawalTaskStarterPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-task-starter.page";
import {
    HousingWithdrawalDraftPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-draft.page";
import {
    HousingWithdrawalTaskDetailPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-task-detail.page";
import {
    HousingWithdrawalEditorDialog
} from "@app/withdrawal/housing-withdrawals/components/housing-withdrawal-editor.dialog";
import {WithdrawalReasonSelect} from "@app/withdrawal/withdrawals/components/withdrawal-reason.select";
import {WithdrawalReasonPipe} from "@app/shared/pipes/withdrawal-reason.pipe";
import {EligibilityCodeEditorDialog} from "@app/withdrawal/eligibility-codes/components/eligibility-code-editor.dialog";
import {EligibilityCodeEffects} from "@app/withdrawal/eligibility-codes/state/eligibility-code.effect";
import {EligibilityCodeListPage} from "@app/withdrawal/eligibility-codes/pages/eligibility-code-list.page";
import {UniversityCodeEffects} from "@app/withdrawal/university-codes/state/university-code.effect";
import {UniversityCodeAutocomplete} from "@app/withdrawal/university-codes/components/university-code.autocomplete";
import {UniversityCodeListPage} from "@app/withdrawal/university-codes/pages/university-code-list.page";
import {UniversityCodeLookup} from "@app/withdrawal/university-codes/components/university-code.lookup";
import {UniversityCodeEditorDialog} from "@app/withdrawal/university-codes/components/university-code-editor.dialog";
import {
    WithdrawalConfigurationEffects
} from "@app/withdrawal/withdrawal-configurations/state/withdrawal-configuration.effect";
import {
    WithdrawalConfigurationListPage
} from "@app/withdrawal/withdrawal-configurations/pages/withdrawal-configuration-list.page";
import {
    WithdrawalConfigurationEditorDialog
} from "@app/withdrawal/withdrawal-configurations/components/withdrawal-configuration-editor.dialog";
import {
    WithdrawalAmendmentDraftPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-draft.page";
import {
    WithdrawalAmendmentEditorDialog
} from "@app/withdrawal/withdrawal-amendments/components/withdrawal-amendment-editor.dialog";
import {
    WithdrawalAmendmentSidebar
} from "@app/withdrawal/withdrawal-amendments/components/withdrawal-amendment.sidebar";
import {
    WithdrawalAmendmentInboxPage
} from "@app/withdrawal/withdrawal-amendments/pages/inbox/withdrawal-amendment-inbox.page";
import {
    WithdrawalAmendmentWorkflowPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-workflow.page";
import {
    WithdrawalAmendmentAssignedTaskPage
} from "@app/withdrawal/withdrawal-amendments/pages/inbox/withdrawal-amendment-assigned-task.page";
import {
    WithdrawalAmendmentPooledTaskPage
} from "@app/withdrawal/withdrawal-amendments/pages/inbox/withdrawal-amendment-pooled-task.page";
import {
    WithdrawalAmendmentArchivedRecordPage
} from "@app/withdrawal/withdrawal-amendments/pages/inbox/withdrawal-amendment-archived-record.page";
import {
    WithdrawalAmendmentTaskStarterPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-task-starter.page";
import {WithdrawalAmendmentPage} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment.page";
import {
    WithdrawalAmendmentTaskPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-task.page";
import {
    WithdrawalAmendmentTaskDetailPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-task-detail.page";
import {
    WithdrawalAmendmentRegisterPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-register.page";
import {
    WithdrawalAmendmentCheckPage
} from "@app/withdrawal/withdrawal-amendments/pages/workflow/withdrawal-amendment-check.page";
import {
    WithdrawalAmendmentRecordDetailPage
} from "@app/withdrawal/withdrawal-amendments/pages/archive/withdrawal-amendment-record-detail.page";
import {WithdrawalEffects} from "@app/withdrawal/withdrawals/state/withdrawal.effect";
import {WithdrawalLookup} from "@app/withdrawal/withdrawals/components/withdrawal.lookup";
import {WithdrawalAmendmentEffects} from "@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.effect";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        WithdrawalRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            EligibilityCodeEffects,
            UniversityCodeEffects,
            WithdrawalConfigurationEffects,
            ProgramEffects,
            WithdrawalBudgetEffects,
            WithdrawalChecklistEffects,
            WithdrawalEffects,
            WithdrawalAmendmentEffects,
            ProgramWithdrawalEffects,
            HajjWithdrawalEffects,
            EducationWithdrawalEffects,
            HousingWithdrawalEffects,
        ]),
    ],
    declarations: [
        // withdrawal configuration
        WithdrawalConfigurationListPage,
        WithdrawalConfigurationEditorDialog,
        // eligibility code
        EligibilityCodeEditorDialog,
        EligibilityCodeListPage,
        // university code
        UniversityCodeAutocomplete,
        UniversityCodeListPage,
        UniversityCodeLookup,
        UniversityCodeEditorDialog,
        // withdrawal budgets
        WithdrawalBudgetEditorDialog,
        WithdrawalBudgetListPage,
        WithdrawalBudgetDetailPage,
        // withdrawal checklist
        WithdrawalLookup,
        WithdrawalSourceSelect,
        WithdrawalChecklistListPage,
        WithdrawalChecklistEditorDialog,
        // program
        ProgramAutocomplete,
        ProgramListPage,
        // withdrawal
        WithdrawalSourceSelect,
        WithdrawalReasonSelect,
        // program withdrawal
        ProgramWithdrawalDocumentTable,
        ProgramWithdrawalDocumentChecklistTable,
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
        ProgramWithdrawalRegisterPage,
        ProgramWithdrawalCheckPage,
        ProgramWithdrawalTaskDetailPage,
        ProgramWithdrawalWorkflowPage,
        ProgramWithdrawalEditorDialog,
        // hajj withdrawal
        HajjWithdrawalDocumentTable,
        HajjWithdrawalDocumentChecklistTable,
        HajjWithdrawalInboxPage,
        HajjWithdrawalWorkflowPage,
        HajjWithdrawalSidebar,
        HajjWithdrawalAssignedTaskPage,
        HajjWithdrawalPooledTaskPage,
        HajjWithdrawalArchivedRecordPage,
        HajjWithdrawalPage,
        HajjWithdrawalTaskPage,
        HajjWithdrawalTaskStarterPage,
        HajjWithdrawalDraftPage,
        HajjWithdrawalTaskDetailPage,
        HajjWithdrawalWorkflowPage,
        HajjWithdrawalEditorDialog,
        // education withdrawal
        EducationWithdrawalDocumentTable,
        EducationWithdrawalDocumentChecklistTable,
        EducationWithdrawalInboxPage,
        EducationWithdrawalWorkflowPage,
        EducationWithdrawalSidebar,
        EducationWithdrawalAssignedTaskPage,
        EducationWithdrawalPooledTaskPage,
        EducationWithdrawalArchivedRecordPage,
        EducationWithdrawalPage,
        EducationWithdrawalTaskPage,
        EducationWithdrawalTaskStarterPage,
        EducationWithdrawalDraftPage,
        EducationWithdrawalTaskDetailPage,
        EducationWithdrawalWorkflowPage,
        EducationWithdrawalEditorDialog,
        // housing withdrawal
        HousingWithdrawalDocumentTable,
        HousingWithdrawalDocumentChecklistTable,
        HousingWithdrawalInboxPage,
        HousingWithdrawalWorkflowPage,
        HousingWithdrawalSidebar,
        HousingWithdrawalAssignedTaskPage,
        HousingWithdrawalPooledTaskPage,
        HousingWithdrawalArchivedRecordPage,
        HousingWithdrawalPage,
        HousingWithdrawalTaskPage,
        HousingWithdrawalTaskStarterPage,
        HousingWithdrawalDraftPage,
        HousingWithdrawalTaskDetailPage,
        HousingWithdrawalWorkflowPage,
        HousingWithdrawalEditorDialog,
        // withdrawal amendment
        WithdrawalAmendmentEditorDialog,
        WithdrawalAmendmentSidebar,
        WithdrawalAmendmentInboxPage,
        WithdrawalAmendmentWorkflowPage,
        WithdrawalAmendmentAssignedTaskPage,
        WithdrawalAmendmentPooledTaskPage,
        WithdrawalAmendmentArchivedRecordPage,
        WithdrawalAmendmentTaskStarterPage,
        WithdrawalAmendmentPage,
        WithdrawalAmendmentTaskPage,
        WithdrawalAmendmentTaskDetailPage,
        WithdrawalAmendmentDraftPage,
        WithdrawalAmendmentRegisterPage,
        WithdrawalAmendmentCheckPage,
        WithdrawalAmendmentRecordDetailPage,
    ],
    exports: [
        ProgramAutocomplete,
        WithdrawalSourceSelect,
        WithdrawalReasonSelect,
    ],
    providers: [
        WithdrawalSourcePipe,
        WithdrawalReasonPipe,
        WithdrawalService
    ]
})
export class WithdrawalModule {
    constructor() {
    }
}
