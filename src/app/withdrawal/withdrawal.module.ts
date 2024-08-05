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
import {ProgramEffects} from "@app/withdrawal/programs/store/program.effect";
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
import {
    ProgramWithdrawalDocumentTable
} from "@app/withdrawal/program-withdrawals/components/program-withdrawal-document.table";
import {WithdrawalSourcePipe} from "@app/shared/pipes/withdrawal-source.pipe";
import {WithdrawalSourceSelect} from "@app/withdrawal/withdrawals/components/withdrawal-source.select";
import {
    ProgramWithdrawalDocumentChecklistTable
} from "@app/withdrawal/program-withdrawals/components/program-withdrawal-document-checklist.table";
import {WithdrawalChecklistEffects} from "@app/withdrawal/withdrawal-checklists/store/withdrawal-checklist.effect";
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
import {EligibilityCodeEffects} from "@app/withdrawal/eligibility-codes/store/eligibility-code.effect";
import {EligibilityCodeListPage} from "@app/withdrawal/eligibility-codes/pages/eligibility-code-list.page";
import {UniversityCodeEffects} from "@app/withdrawal/university-codes/store/university-code.effect";
import {UniversityCodeAutocomplete} from "@app/withdrawal/university-codes/components/university-code.autocomplete";
import {UniversityCodeListPage} from "@app/withdrawal/university-codes/pages/university-code-list.page";
import {UniversityCodeLookup} from "@app/withdrawal/university-codes/components/university-code.lookup";
import {UniversityCodeEditorDialog} from "@app/withdrawal/university-codes/components/university-code-editor.dialog";
import {
    WithdrawalConfigurationEffects
} from "@app/withdrawal/withdrawal-configurations/store/withdrawal-configuration.effect";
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
import {WithdrawalEffects} from "@app/withdrawal/withdrawals/store/withdrawal.effect";
import {WithdrawalLookup} from "@app/withdrawal/withdrawals/components/withdrawal.lookup";
import {WithdrawalAmendmentEffects} from "@app/withdrawal/withdrawal-amendments/store/withdrawal-amendment.effect";
import {
    WithdrawalCancellationEffects
} from "@app/withdrawal/withdrawal-cancellations/store/withdrawal-cancellation.effect";
import {
    WithdrawalCancellationEditorDialog
} from "@app/withdrawal/withdrawal-cancellations/components/withdrawal-cancellation-editor.dialog";
import {
    WithdrawalCancellationSidebar
} from "@app/withdrawal/withdrawal-cancellations/components/withdrawal-cancellation.sidebar";
import {
    WithdrawalCancellationInboxPage
} from "@app/withdrawal/withdrawal-cancellations/pages/inbox/withdrawal-cancellation-inbox.page";
import {
    WithdrawalCancellationWorkflowPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-workflow.page";
import {
    WithdrawalCancellationAssignedTaskPage
} from "@app/withdrawal/withdrawal-cancellations/pages/inbox/withdrawal-cancellation-assigned-task.page";
import {
    WithdrawalCancellationPooledTaskPage
} from "@app/withdrawal/withdrawal-cancellations/pages/inbox/withdrawal-cancellation-pooled-task.page";
import {
    WithdrawalCancellationArchivedRecordPage
} from "@app/withdrawal/withdrawal-cancellations/pages/inbox/withdrawal-cancellation-archived-record.page";
import {
    WithdrawalCancellationTaskStarterPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-task-starter.page";
import {
    WithdrawalCancellationPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation.page";
import {
    WithdrawalCancellationTaskPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-task.page";
import {
    WithdrawalCancellationTaskDetailPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-task-detail.page";
import {
    WithdrawalCancellationDraftPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-draft.page";
import {
    WithdrawalCancellationRegisterPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-register.page";
import {
    WithdrawalCancellationCheckPage
} from "@app/withdrawal/withdrawal-cancellations/pages/workflow/withdrawal-cancellation-check.page";
import {
    WithdrawalCancellationRecordDetailPage
} from "@app/withdrawal/withdrawal-cancellations/pages/archive/withdrawal-cancellation-record-detail.page";
import {EosWithdrawalDocumentTable} from "@app/withdrawal/eos-withdrawals/components/eos-withdrawal-document.table";
import {
    EosWithdrawalDocumentChecklistTable
} from "@app/withdrawal/eos-withdrawals/components/eos-withdrawal-document-checklist.table";
import {EosWithdrawalInboxPage} from "@app/withdrawal/eos-withdrawals/pages/inbox/eos-withdrawal-inbox.page";
import {EosWithdrawalWorkflowPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-workflow.page";
import {EosWithdrawalSidebar} from "@app/withdrawal/eos-withdrawals/components/eos-withdrawal.sidebar";
import {
    EosWithdrawalAssignedTaskPage
} from "@app/withdrawal/eos-withdrawals/pages/inbox/eos-withdrawal-assigned-task.page";
import {EosWithdrawalPooledTaskPage} from "@app/withdrawal/eos-withdrawals/pages/inbox/eos-withdrawal-pooled-task.page";
import {
    EosWithdrawalArchivedRecordPage
} from "@app/withdrawal/eos-withdrawals/pages/inbox/eos-withdrawal-archived-record.page";
import {EosWithdrawalPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal.page";
import {EosWithdrawalTaskPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-task.page";
import {
    EosWithdrawalTaskStarterPage
} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-task-starter.page";
import {EosWithdrawalDraftPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-draft.page";
import {
    EosWithdrawalTaskDetailPage
} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-task-detail.page";
import {EosWithdrawalEditorDialog} from "@app/withdrawal/eos-withdrawals/components/eos-withdrawal-editor.dialog";
import {EosWithdrawalEffects} from "@app/withdrawal/eos-withdrawals/store/eos-withdrawal.effect";
import {DormantWithdrawalEffects} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.effect";
import {
    DormantWithdrawalDocumentTable
} from "@app/withdrawal/dormant-withdrawals/components/dormant-withdrawal-document.table";
import {
    DormantWithdrawalDocumentChecklistTable
} from "@app/withdrawal/dormant-withdrawals/components/dormant-withdrawal-document-checklist.table";
import {
    DormantWithdrawalInboxPage
} from "@app/withdrawal/dormant-withdrawals/pages/inbox/dormant-withdrawal-inbox.page";
import {
    DormantWithdrawalWorkflowPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-workflow.page";
import {DormantWithdrawalSidebar} from "@app/withdrawal/dormant-withdrawals/components/dormant-withdrawal.sidebar";
import {
    DormantWithdrawalAssignedTaskPage
} from "@app/withdrawal/dormant-withdrawals/pages/inbox/dormant-withdrawal-assigned-task.page";
import {
    DormantWithdrawalPooledTaskPage
} from "@app/withdrawal/dormant-withdrawals/pages/inbox/dormant-withdrawal-pooled-task.page";
import {
    DormantWithdrawalArchivedRecordPage
} from "@app/withdrawal/dormant-withdrawals/pages/inbox/dormant-withdrawal-archived-record.page";
import {DormantWithdrawalPage} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal.page";
import {
    DormantWithdrawalTaskPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-task.page";
import {
    DormantWithdrawalTaskStarterPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-task-starter.page";
import {
    DormantWithdrawalDraftPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-draft.page";
import {
    DormantWithdrawalTaskDetailPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-task-detail.page";
import {
    DormantWithdrawalEditorDialog
} from "@app/withdrawal/dormant-withdrawals/components/dormant-withdrawal-editor.dialog";
import {EscalationCodeEffects} from "@app/withdrawal/escalation-codes/store/escalation-code.effect";
import {EscalationCodeEditorDialog} from "@app/withdrawal/escalation-codes/components/escalation-code-editor.dialog";
import {EscalationCodeListPage} from "@app/withdrawal/escalation-codes/pages/escalation-code-list.page";
import {
    WithdrawalEscalationConfigurationEffects
} from "@app/withdrawal/withdrawal-escalation-configurations/store/withdrawal-escalation-configuration.effect";
import {
    WithdrawalEscalationConfigurationListPage
} from "@app/withdrawal/withdrawal-escalation-configurations/pages/withdrawal-escalation-configuration-list.page";
import {
    WithdrawalEscalationConfigurationEditorDialog
} from "@app/withdrawal/withdrawal-escalation-configurations/components/withdrawal-escalation-configuration-editor.dialog";
import {FiftyWithdrawalEffects} from "@app/withdrawal/fifty-withdrawals/store/fifty-withdrawal.effect";
import {DeathWithdrawalEffects} from "@app/withdrawal/death-withdrawals/store/death-withdrawal.effect";
import {VoluntaryWithdrawalEffects} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.effect";
import {DisabilityWithdrawalEffects} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.effect";
import {
    FiftyWithdrawalDocumentTable
} from "@app/withdrawal/fifty-withdrawals/components/fifty-withdrawal-document.table";
import {
    FiftyWithdrawalDocumentChecklistTable
} from "@app/withdrawal/fifty-withdrawals/components/fifty-withdrawal-document-checklist.table";
import {FiftyWithdrawalInboxPage} from "@app/withdrawal/fifty-withdrawals/pages/inbox/fifty-withdrawal-inbox.page";
import {
    FiftyWithdrawalWorkflowPage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-workflow.page";
import {FiftyWithdrawalSidebar} from "@app/withdrawal/fifty-withdrawals/components/fifty-withdrawal.sidebar";
import {
    FiftyWithdrawalAssignedTaskPage
} from "@app/withdrawal/fifty-withdrawals/pages/inbox/fifty-withdrawal-assigned-task.page";
import {
    FiftyWithdrawalPooledTaskPage
} from "@app/withdrawal/fifty-withdrawals/pages/inbox/fifty-withdrawal-pooled-task.page";
import {
    FiftyWithdrawalArchivedRecordPage
} from "@app/withdrawal/fifty-withdrawals/pages/inbox/fifty-withdrawal-archived-record.page";
import {FiftyWithdrawalPage} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal.page";
import {FiftyWithdrawalTaskPage} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-task.page";
import {
    FiftyWithdrawalTaskStarterPage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-task-starter.page";
import {FiftyWithdrawalDraftPage} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-draft.page";
import {
    FiftyWithdrawalTaskDetailPage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-task-detail.page";
import {FiftyWithdrawalEditorDialog} from "@app/withdrawal/fifty-withdrawals/components/fifty-withdrawal-editor.dialog";
import {
    VoluntaryWithdrawalDocumentTable
} from "@app/withdrawal/voluntary-withdrawals/components/voluntary-withdrawal-document.table";
import {
    VoluntaryWithdrawalDocumentChecklistTable
} from "@app/withdrawal/voluntary-withdrawals/components/voluntary-withdrawal-document-checklist.table";
import {
    VoluntaryWithdrawalInboxPage
} from "@app/withdrawal/voluntary-withdrawals/pages/inbox/voluntary-withdrawal-inbox.page";
import {
    VoluntaryWithdrawalWorkflowPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-workflow.page";
import {
    VoluntaryWithdrawalSidebar
} from "@app/withdrawal/voluntary-withdrawals/components/voluntary-withdrawal.sidebar";
import {
    VoluntaryWithdrawalAssignedTaskPage
} from "@app/withdrawal/voluntary-withdrawals/pages/inbox/voluntary-withdrawal-assigned-task.page";
import {
    VoluntaryWithdrawalPooledTaskPage
} from "@app/withdrawal/voluntary-withdrawals/pages/inbox/voluntary-withdrawal-pooled-task.page";
import {
    VoluntaryWithdrawalArchivedRecordPage
} from "@app/withdrawal/voluntary-withdrawals/pages/inbox/voluntary-withdrawal-archived-record.page";
import {VoluntaryWithdrawalPage} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal.page";
import {
    VoluntaryWithdrawalTaskPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-task.page";
import {
    VoluntaryWithdrawalTaskStarterPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-task-starter.page";
import {
    VoluntaryWithdrawalDraftPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-draft.page";
import {
    VoluntaryWithdrawalTaskDetailPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-task-detail.page";
import {
    VoluntaryWithdrawalEditorDialog
} from "@app/withdrawal/voluntary-withdrawals/components/voluntary-withdrawal-editor.dialog";
import {
    DeathWithdrawalDocumentTable
} from "@app/withdrawal/death-withdrawals/components/death-withdrawal-document.table";
import {
    DeathWithdrawalDocumentChecklistTable
} from "@app/withdrawal/death-withdrawals/components/death-withdrawal-document-checklist.table";
import {DeathWithdrawalInboxPage} from "@app/withdrawal/death-withdrawals/pages/inbox/death-withdrawal-inbox.page";
import {
    DeathWithdrawalWorkflowPage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-workflow.page";
import {DeathWithdrawalSidebar} from "@app/withdrawal/death-withdrawals/components/death-withdrawal.sidebar";
import {
    DeathWithdrawalAssignedTaskPage
} from "@app/withdrawal/death-withdrawals/pages/inbox/death-withdrawal-assigned-task.page";
import {
    DeathWithdrawalPooledTaskPage
} from "@app/withdrawal/death-withdrawals/pages/inbox/death-withdrawal-pooled-task.page";
import {
    DeathWithdrawalArchivedRecordPage
} from "@app/withdrawal/death-withdrawals/pages/inbox/death-withdrawal-archived-record.page";
import {DeathWithdrawalPage} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal.page";
import {DeathWithdrawalTaskPage} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-task.page";
import {
    DeathWithdrawalTaskStarterPage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-task-starter.page";
import {DeathWithdrawalDraftPage} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-draft.page";
import {
    DeathWithdrawalTaskDetailPage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-task-detail.page";
import {DeathWithdrawalEditorDialog} from "@app/withdrawal/death-withdrawals/components/death-withdrawal-editor.dialog";
import {
    DisabilityWithdrawalDocumentTable
} from "@app/withdrawal/disability-withdrawals/components/disability-withdrawal-document.table";
import {
    DisabilityWithdrawalDocumentChecklistTable
} from "@app/withdrawal/disability-withdrawals/components/disability-withdrawal-document-checklist.table";
import {
    DisabilityWithdrawalInboxPage
} from "@app/withdrawal/disability-withdrawals/pages/inbox/disability-withdrawal-inbox.page";
import {
    DisabilityWithdrawalWorkflowPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-workflow.page";
import {
    DisabilityWithdrawalSidebar
} from "@app/withdrawal/disability-withdrawals/components/disability-withdrawal.sidebar";
import {
    DisabilityWithdrawalAssignedTaskPage
} from "@app/withdrawal/disability-withdrawals/pages/inbox/disability-withdrawal-assigned-task.page";
import {
    DisabilityWithdrawalPooledTaskPage
} from "@app/withdrawal/disability-withdrawals/pages/inbox/disability-withdrawal-pooled-task.page";
import {
    DisabilityWithdrawalArchivedRecordPage
} from "@app/withdrawal/disability-withdrawals/pages/inbox/disability-withdrawal-archived-record.page";
import {
    DisabilityWithdrawalPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal.page";
import {
    DisabilityWithdrawalTaskPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-task.page";
import {
    DisabilityWithdrawalTaskStarterPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-task-starter.page";
import {
    DisabilityWithdrawalDraftPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-draft.page";
import {
    DisabilityWithdrawalTaskDetailPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-task-detail.page";
import {
    DisabilityWithdrawalEditorDialog
} from "@app/withdrawal/disability-withdrawals/components/disability-withdrawal-editor.dialog";
import {HajjWithdrawalReportPage} from "@app/withdrawal/hajj-withdrawals/pages/inbox/hajj-withdrawal-report.page";
import {
    DeathWithdrawalBeneficiaryEditorDialog
} from "@app/withdrawal/death-withdrawals/components/death-withdrawal-beneficiary-editor.dialog";
import {WithdrawalLandingPage} from "@app/withdrawal/withdrawals/pages/withdrawal-landing.page";
import {RegistryModule} from "@app/registry/registry.module";
import {HajjWithdrawalRequestPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-request.page";
import {
    HajjWithdrawalRegisterPage
} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-register.page";
import {HajjWithdrawalVerifyPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-verify.page";
import {HajjWithdrawalCheckPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-check.page";
import {HajjWithdrawalApprovePage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-approve.page";
import {HajjWithdrawalPreparePage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-prepare.page";
import {
    EducationWithdrawalPreparePage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-prepare.page";
import {
    EducationWithdrawalRequestPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-request.page";
import {
    EducationWithdrawalRegisterPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-register.page";
import {
    EducationWithdrawalVerifyPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-verify.page";
import {
    EducationWithdrawalCheckPage
} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal-check.page";
import {
    HousingWithdrawalPreparePage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-prepare.page";
import {
    HousingWithdrawalRequestPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-request.page";
import {WithdrawalTrackerEffects} from "@app/withdrawal/withdrawal-trackers/store/withdrawal-tracker.effect";
import {WithdrawalTrackerListPage} from "@app/withdrawal/withdrawal-trackers/pages/withdrawal-tracker-list.page";
import {
    HousingWithdrawalRegisterPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-register.page";
import {
    HousingWithdrawalVerifyPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-verify.page";
import {
    HousingWithdrawalCheckPage
} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal-check.page";
import {
    ProgramWithdrawalPreparePage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-prepare.page";
import {
    ProgramWithdrawalRequestPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-request.page";
import {
    ProgramWithdrawalVerifyPage
} from "@app/withdrawal/program-withdrawals/pages/workflow/program-withdrawal-verify.page";
import {
    WithdrawalDocumentAttachmentListComponent
} from "@app/withdrawal/shared/components/withdrawal-document-attachment-list.component";
import {EosWithdrawalPreparePage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-prepare.page";
import {EosWithdrawalRequestPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-request.page";
import {EosWithdrawalRegisterPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-register.page";
import {EosWithdrawalVerifyPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-verify.page";
import {EosWithdrawalCheckPage} from "@app/withdrawal/eos-withdrawals/pages/workflow/eos-withdrawal-check.page";
import {
    DormantWithdrawalPreparePage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-prepare.page";
import {
    DormantWithdrawalRequestPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-request.page";
import {
    DormantWithdrawalRegisterPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-register.page";
import {
    DormantWithdrawalVerifyPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-verify.page";
import {
    DormantWithdrawalCheckPage
} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal-check.page";
import {
    FiftyWithdrawalPreparePage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-prepare.page";
import {
    FiftyWithdrawalRequestPage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-request.page";
import {
    FiftyWithdrawalRegisterPage
} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-register.page";
import {FiftyWithdrawalVerifyPage} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-verify.page";
import {FiftyWithdrawalCheckPage} from "@app/withdrawal/fifty-withdrawals/pages/workflow/fifty-withdrawal-check.page";
import {
    VoluntaryWithdrawalPreparePage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-prepare.page";
import {
    VoluntaryWithdrawalRequestPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-request.page";
import {
    VoluntaryWithdrawalRegisterPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-register.page";
import {
    VoluntaryWithdrawalVerifyPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-verify.page";
import {
    VoluntaryWithdrawalCheckPage
} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal-check.page";
import {
    DeathWithdrawalPreparePage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-prepare.page";
import {
    DeathWithdrawalRequestPage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-request.page";
import {
    DeathWithdrawalRegisterPage
} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-register.page";
import {DeathWithdrawalVerifyPage} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-verify.page";
import {DeathWithdrawalCheckPage} from "@app/withdrawal/death-withdrawals/pages/workflow/death-withdrawal-check.page";
import {
    DisabilityWithdrawalPreparePage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-prepare.page";
import {
    DisabilityWithdrawalRequestPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-request.page";
import {
    DisabilityWithdrawalRegisterPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-register.page";
import {
    DisabilityWithdrawalVerifyPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-verify.page";
import {
    DisabilityWithdrawalCheckPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal-check.page";
import {WithdrawalTrackerDetailPage} from "@app/withdrawal/withdrawal-trackers/pages/withdrawal-tracker-detail.page";
import {
    HajjWithdrawalSpblJournalTable
} from "@app/withdrawal/hajj-withdrawals/components/hajj-withdrawal-spbl-journal.table";
import {
    EducationWithdrawalSpblJournalTable
} from "@app/withdrawal/education-withdrawals/components/education-withdrawal-spbl-journal.table";
import {
    HousingWithdrawalSpblJournalTable
} from "@app/withdrawal/housing-withdrawals/components/housing-withdrawal-spbl-journal.table";
import {
    ProgramWithdrawalSpblJournalTable
} from "@app/withdrawal/program-withdrawals/components/program-withdrawal-spbl-journal.table";
import {
    EosWithdrawalSpblJournalTable
} from "@app/withdrawal/eos-withdrawals/components/eos-withdrawal-spbl-journal.table";
import {
    DisabilityWithdrawalSpblJournalTable
} from "@app/withdrawal/disability-withdrawals/components/disability-withdrawal-spbl-journal.table";
import {
    DormantWithdrawalSpblJournalTable
} from "@app/withdrawal/dormant-withdrawals/components/dormant-withdrawal-spbl-journal.table";
import {
    FiftyWithdrawalSpblJournalTable
} from "@app/withdrawal/fifty-withdrawals/components/fifty-withdrawal-spbl-journal.table";
import {
    VoluntaryWithdrawalSpblJournalTable
} from "@app/withdrawal/voluntary-withdrawals/components/voluntary-withdrawal-spbl-journal.table";
import {
    DeathWithdrawalSpblJournalTable
} from "@app/withdrawal/death-withdrawals/components/death-withdrawal-spbl-journal.table";
import {TranslateModule} from "@ngx-translate/core";


@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        RegistryModule,
        WithdrawalRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            EligibilityCodeEffects,
            EscalationCodeEffects,
            UniversityCodeEffects,
            WithdrawalConfigurationEffects,
            WithdrawalChecklistEffects,
            WithdrawalEscalationConfigurationEffects,
            ProgramEffects,
            WithdrawalChecklistEffects,
            WithdrawalEffects,
            WithdrawalTrackerEffects,
            ProgramWithdrawalEffects,
            HajjWithdrawalEffects,
            EducationWithdrawalEffects,
            HousingWithdrawalEffects,
            EosWithdrawalEffects,
            DormantWithdrawalEffects,
            FiftyWithdrawalEffects,
            VoluntaryWithdrawalEffects,
            DeathWithdrawalEffects,
            DisabilityWithdrawalEffects,
            WithdrawalAmendmentEffects,
            WithdrawalCancellationEffects,
            UniversityCodeEffects,
        ]),
        TranslateModule,
    ],
    declarations: [
        //university
        UniversityCodeListPage,
        UniversityCodeLookup,
        UniversityCodeAutocomplete,
        UniversityCodeEditorDialog,
        // withdrawal
        WithdrawalLandingPage,
        WithdrawalLookup,
        WithdrawalSourceSelect,
        WithdrawalDocumentAttachmentListComponent,
        // withdrawal configuration
        WithdrawalConfigurationListPage,
        WithdrawalConfigurationEditorDialog,
        // withdrawal checklist
        WithdrawalChecklistListPage,
        WithdrawalChecklistEditorDialog,
        // withdrawal escalation configuration
        WithdrawalEscalationConfigurationListPage,
        WithdrawalEscalationConfigurationEditorDialog,
        // eligibility code
        EligibilityCodeEditorDialog,
        EligibilityCodeListPage,
        // escalation code
        EscalationCodeEditorDialog,
        EscalationCodeListPage,
        // university code
        UniversityCodeAutocomplete,
        UniversityCodeListPage,
        UniversityCodeLookup,
        UniversityCodeEditorDialog,
        // program
        ProgramAutocomplete,
        ProgramListPage,
        // withdrawal
        WithdrawalSourceSelect,
        WithdrawalReasonSelect,
        // withdrawal tracker
        WithdrawalTrackerListPage,
        WithdrawalTrackerDetailPage,
        // program withdrawal
        ProgramWithdrawalDocumentTable,
        ProgramWithdrawalDocumentChecklistTable,
        ProgramWithdrawalSpblJournalTable,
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
        ProgramWithdrawalPreparePage,
        ProgramWithdrawalRequestPage,
        ProgramWithdrawalRegisterPage,
        ProgramWithdrawalVerifyPage,
        ProgramWithdrawalCheckPage,
        ProgramWithdrawalTaskDetailPage,
        ProgramWithdrawalWorkflowPage,
        ProgramWithdrawalEditorDialog,
        // hajj withdrawal
        HajjWithdrawalDocumentTable,
        HajjWithdrawalDocumentChecklistTable,
        HajjWithdrawalSpblJournalTable,
        HajjWithdrawalInboxPage,
        HajjWithdrawalWorkflowPage,
        HajjWithdrawalSidebar,
        HajjWithdrawalAssignedTaskPage,
        HajjWithdrawalPooledTaskPage,
        HajjWithdrawalArchivedRecordPage,
        HajjWithdrawalReportPage,
        HajjWithdrawalPage,
        HajjWithdrawalTaskPage,
        HajjWithdrawalTaskStarterPage,
        HajjWithdrawalDraftPage,
        HajjWithdrawalPreparePage,
        HajjWithdrawalRequestPage,
        HajjWithdrawalRegisterPage,
        HajjWithdrawalVerifyPage,
        HajjWithdrawalCheckPage,
        HajjWithdrawalApprovePage,
        HajjWithdrawalTaskDetailPage,
        HajjWithdrawalWorkflowPage,
        HajjWithdrawalEditorDialog,
        // education withdrawal
        EducationWithdrawalDocumentTable,
        EducationWithdrawalDocumentChecklistTable,
        EducationWithdrawalSpblJournalTable,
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
        EducationWithdrawalPreparePage,
        EducationWithdrawalRequestPage,
        EducationWithdrawalRegisterPage,
        EducationWithdrawalVerifyPage,
        EducationWithdrawalCheckPage,
        EducationWithdrawalTaskDetailPage,
        EducationWithdrawalWorkflowPage,
        EducationWithdrawalEditorDialog,
        // housing withdrawal
        HousingWithdrawalDocumentTable,
        HousingWithdrawalDocumentChecklistTable,
        HousingWithdrawalSpblJournalTable,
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
        HousingWithdrawalPreparePage,
        HousingWithdrawalRequestPage,
        HousingWithdrawalRegisterPage,
        HousingWithdrawalVerifyPage,
        HousingWithdrawalCheckPage,
        HousingWithdrawalTaskDetailPage,
        HousingWithdrawalWorkflowPage,
        HousingWithdrawalEditorDialog,
        // eos withdrawal
        EosWithdrawalDocumentTable,
        EosWithdrawalDocumentChecklistTable,
        EosWithdrawalSpblJournalTable,
        EosWithdrawalInboxPage,
        EosWithdrawalWorkflowPage,
        EosWithdrawalSidebar,
        EosWithdrawalAssignedTaskPage,
        EosWithdrawalPooledTaskPage,
        EosWithdrawalArchivedRecordPage,
        EosWithdrawalPage,
        EosWithdrawalTaskPage,
        EosWithdrawalTaskStarterPage,
        EosWithdrawalDraftPage,
        EosWithdrawalPreparePage,
        EosWithdrawalRequestPage,
        EosWithdrawalRegisterPage,
        EosWithdrawalVerifyPage,
        EosWithdrawalCheckPage,
        EosWithdrawalTaskDetailPage,
        EosWithdrawalWorkflowPage,
        EosWithdrawalEditorDialog,
        // dormant withdrawal
        DormantWithdrawalDocumentTable,
        DormantWithdrawalDocumentChecklistTable,
        DormantWithdrawalInboxPage,
        DormantWithdrawalWorkflowPage,
        DormantWithdrawalSidebar,
        DormantWithdrawalAssignedTaskPage,
        DormantWithdrawalPooledTaskPage,
        DormantWithdrawalArchivedRecordPage,
        DormantWithdrawalPage,
        DormantWithdrawalTaskPage,
        DormantWithdrawalTaskStarterPage,
        DormantWithdrawalDraftPage,
        DormantWithdrawalPreparePage,
        DormantWithdrawalTaskDetailPage,
        DormantWithdrawalRequestPage,
        DormantWithdrawalRegisterPage,
        DormantWithdrawalVerifyPage,
        DormantWithdrawalCheckPage,
        DormantWithdrawalWorkflowPage,
        DormantWithdrawalEditorDialog,
        DormantWithdrawalSpblJournalTable,
        // fifty withdrawal
        FiftyWithdrawalDocumentTable,
        FiftyWithdrawalDocumentChecklistTable,
        FiftyWithdrawalInboxPage,
        FiftyWithdrawalWorkflowPage,
        FiftyWithdrawalSidebar,
        FiftyWithdrawalAssignedTaskPage,
        FiftyWithdrawalPooledTaskPage,
        FiftyWithdrawalArchivedRecordPage,
        FiftyWithdrawalPage,
        FiftyWithdrawalTaskPage,
        FiftyWithdrawalTaskStarterPage,
        FiftyWithdrawalDraftPage,
        FiftyWithdrawalPreparePage,
        FiftyWithdrawalRequestPage,
        FiftyWithdrawalRegisterPage,
        FiftyWithdrawalVerifyPage,
        FiftyWithdrawalCheckPage,
        FiftyWithdrawalTaskDetailPage,
        FiftyWithdrawalWorkflowPage,
        FiftyWithdrawalEditorDialog,
        FiftyWithdrawalSpblJournalTable,
        // voluntary withdrawal
        VoluntaryWithdrawalDocumentTable,
        VoluntaryWithdrawalDocumentChecklistTable,
        VoluntaryWithdrawalInboxPage,
        VoluntaryWithdrawalWorkflowPage,
        VoluntaryWithdrawalSidebar,
        VoluntaryWithdrawalAssignedTaskPage,
        VoluntaryWithdrawalPooledTaskPage,
        VoluntaryWithdrawalArchivedRecordPage,
        VoluntaryWithdrawalPage,
        VoluntaryWithdrawalTaskPage,
        VoluntaryWithdrawalTaskStarterPage,
        VoluntaryWithdrawalDraftPage,
        VoluntaryWithdrawalPreparePage,
        VoluntaryWithdrawalRequestPage,
        VoluntaryWithdrawalRegisterPage,
        VoluntaryWithdrawalVerifyPage,
        VoluntaryWithdrawalCheckPage,
        VoluntaryWithdrawalTaskDetailPage,
        VoluntaryWithdrawalWorkflowPage,
        VoluntaryWithdrawalEditorDialog,
        VoluntaryWithdrawalSpblJournalTable,
        // death withdrawal
        DeathWithdrawalBeneficiaryEditorDialog,
        DeathWithdrawalDocumentTable,
        DeathWithdrawalDocumentChecklistTable,
        DeathWithdrawalInboxPage,
        DeathWithdrawalWorkflowPage,
        DeathWithdrawalSidebar,
        DeathWithdrawalAssignedTaskPage,
        DeathWithdrawalPooledTaskPage,
        DeathWithdrawalArchivedRecordPage,
        DeathWithdrawalPage,
        DeathWithdrawalTaskPage,
        DeathWithdrawalTaskStarterPage,
        DeathWithdrawalDraftPage,
        DeathWithdrawalPreparePage,
        DeathWithdrawalRequestPage,
        DeathWithdrawalRegisterPage,
        DeathWithdrawalVerifyPage,
        DeathWithdrawalCheckPage,
        DeathWithdrawalTaskDetailPage,
        DeathWithdrawalWorkflowPage,
        DeathWithdrawalEditorDialog,
        DeathWithdrawalSpblJournalTable,
        // disability withdrawal
        DisabilityWithdrawalDocumentTable,
        DisabilityWithdrawalDocumentChecklistTable,
        DisabilityWithdrawalSpblJournalTable,
        DisabilityWithdrawalInboxPage,
        DisabilityWithdrawalWorkflowPage,
        DisabilityWithdrawalSidebar,
        DisabilityWithdrawalAssignedTaskPage,
        DisabilityWithdrawalPooledTaskPage,
        DisabilityWithdrawalArchivedRecordPage,
        DisabilityWithdrawalPage,
        DisabilityWithdrawalTaskPage,
        DisabilityWithdrawalTaskStarterPage,
        DisabilityWithdrawalDraftPage,
        DisabilityWithdrawalPreparePage,
        DisabilityWithdrawalRequestPage,
        DisabilityWithdrawalRegisterPage,
        DisabilityWithdrawalVerifyPage,
        DisabilityWithdrawalCheckPage,
        DisabilityWithdrawalTaskDetailPage,
        DisabilityWithdrawalWorkflowPage,
        DisabilityWithdrawalEditorDialog,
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
        // withdrawal cancellation
        WithdrawalCancellationEditorDialog,
        WithdrawalCancellationSidebar,
        WithdrawalCancellationInboxPage,
        WithdrawalCancellationWorkflowPage,
        WithdrawalCancellationAssignedTaskPage,
        WithdrawalCancellationPooledTaskPage,
        WithdrawalCancellationArchivedRecordPage,
        WithdrawalCancellationTaskStarterPage,
        WithdrawalCancellationPage,
        WithdrawalCancellationTaskPage,
        WithdrawalCancellationTaskDetailPage,
        WithdrawalCancellationDraftPage,
        WithdrawalCancellationRegisterPage,
        WithdrawalCancellationCheckPage,
        WithdrawalCancellationRecordDetailPage,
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
