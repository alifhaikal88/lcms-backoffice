import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/registry/registry.state';
import {ContributorEffects} from '@app/registry/contributors/store/contributor.effect';
import {ContributorListPage} from '@app/registry/contributors/pages/contributor-list.page';
import {ContributorDetailPage} from '@app/registry/contributors/pages/contributor-detail.page';
import {RegistryService} from "@app/services/registry.service";
import {RegistryRoutingModule} from "@app/registry/registry.route";
import {ContributionCodeEffects} from "@app/registry/contribution-codes/store/contribution-code.effect";
import {ContributionCodeAutocomplete} from "@app/registry/contribution-codes/components/contribution-code.autocomplete";
import {ContributionCodeListPage} from "@app/registry/contribution-codes/pages/contribution-code-list.page";
import {ContributionCodeLookup} from "@app/registry/contribution-codes/components/contribution-code.lookup";
import {
    ContributionCodeEditorDialog
} from "@app/registry/contribution-codes/components/contribution-code-editor.dialog";
import {ContributorRevisionEffects} from "@app/registry/contributor-revisions/store/contributor-revision.effect";
import {
    ContributorRevisionAssignedTaskPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-assigned-task.page";
import {
    ContributorRevisionRecordDetailPage
} from "@app/registry/contributor-revisions/pages/contributor-revision-record-detail.page";
import {
    ContributorRevisionArchivedRecordPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-archived-record.page";
import {ContributorRevisionSidebar} from "@app/registry/contributor-revisions/components/contributor-revision.sidebar";
import {
    ContributorRevisionDraftPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-draft.page";
import {
    ContributorRevisionTaskDetailPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-task-detail.page";
import {ContributorRevisionPage} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision.page";
import {
    ContributorRevisionEditorDialog
} from "@app/registry/contributor-revisions/components/contributor-revision-editor.dialog";
import {
    ContributorRevisionInboxPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-inbox.page";
import {
    ContributorRevisionPooledTaskPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-pooled-task.page";
import {SectionCodeEffects} from "@app/registry/section-codes/store/section-code.effect";
import {UnitCodeEffects} from "@app/registry/unit-codes/store/unit-code.effect";
import {RankCodeEffects} from "@app/registry/rank-codes/store/rank-code.effect";
import {SectionCodeAutocomplete} from "@app/registry/section-codes/components/section-code.autocomplete";
import {SectionCodeEditorDialog} from "@app/registry/section-codes/components/section-code-editor.dialog";
import {SectionCodeListPage} from "@app/registry/section-codes/pages/section-code-list.page";
import {UnitCodeAutocomplete} from "@app/registry/unit-codes/components/unit-code.autocomplete";
import {RankCodeListPage} from "@app/registry/rank-codes/pages/rank-code-list.page";
import {UnitCodeListPage} from "@app/registry/unit-codes/pages/unit-code-list.page";
import {RankCodeAutocomplete} from "@app/registry/rank-codes/components/rank-code.autocomplete";
import {UnitCodeEditorDialog} from "@app/registry/unit-codes/components/unit-code-editor.dialog";
import {RankCodeEditorDialog} from "@app/registry/rank-codes/components/rank-code-editor.dialog";
import {
    ContributionRevisionSidebar
} from "@app/registry/contribution-revisions/components/contribution-revision.sidebar";
import {
    ContributionRevisionAssignedTaskPage
} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-assigned-task.page";
import {
    ContributionRevisionTaskDetailPage
} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-task-detail.page";
import {
    ContributionRevisionInboxPage
} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-inbox.page";
import {
    ContributionRevisionArchivedRecordPage
} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-archived-record.page";
import {
    ContributionRevisionDraftPage
} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-draft.page";
import {
    ContributionRevisionEditorDialog
} from "@app/registry/contribution-revisions/components/contribution-revision-editor.dialog";
import {
    ContributionRevisionPooledTaskPage
} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-pooled-task.page";
import {
    ContributionRevisionRecordDetailPage
} from "@app/registry/contribution-revisions/pages/archive/contribution-revision-record-detail.page";
import {
    ContributionRevisionTaskPage,
} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-task.page";
import {
    ContributionRevisionActionSelect,
} from "@app/registry/contribution-revisions/components/contribution-revision-action.select";
import {ContributionRevisionPage} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision.page";
import {ContributorAccountJournalCategoryPipe} from "@app/shared/pipes/contributor-account-journal-category.pipe";
import {ContributorLookup} from "@app/registry/contributors/components/contributor.lookup";
import {
    ContributorRevisionTypeSelect
} from "@app/registry/contributor-revisions/components/contributor-revision-type.select";
import {
    ContributorRevisionTaskStarterPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-task-starter.page";
import {
    ContributorRevisionWorkflowPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-workflow.page";
import {
    ContributorRevisionTaskPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-task.page";
import {
    ContributionRevisionWorkflowPage
} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-workflow.page";
import {
    ContributionRevisionTaskStarterPage
} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-task-starter.page";
import {ContributorRevisionTypePipe} from "@app/shared/pipes/contributor-revision-type.pipe";
import {ContributionRevisionEffects} from "@app/registry/contribution-revisions/store/contribution-revision.effect";
import {
    ContributorAccountAutocomplete
} from "@app/registry/contributor-accounts/components/contributor-account.autocomplete";
import {ContributorAccountEffects} from "@app/registry/contributor-accounts/store/contributor-account.effect";
import {ContributorAccountListPage} from "@app/registry/contributor-accounts/pages/contributor-account-list.page";
import {ContributorAccountDetailPage} from "@app/registry/contributor-accounts/pages/contributor-account-detail.page";
import {
    ContributionRevisionTypeSelect
} from "@app/registry/contribution-revisions/components/contribution-revision-type.select";
import {ContributionRevisionTypePipe} from "@app/shared/pipes/contribution-revision-type.pipe";
import {ContributionRevisionActionPipe} from "@app/shared/pipes/contribution-revision-action.pipe";
import {ContributorRevisionActionPipe} from "@app/shared/pipes/contributor-revision-action.pipe";
import {
    ContributorAccountEntryTable
} from "@app/registry/contributor-accounts/components/contributor-account-entry.table";
import {
    ContributorAccountDormantListPage
} from "@app/registry/contributor-accounts/pages/contributor-account-dormant-list.page";
import {
    ContributorAccountPredormantListPage
} from "@app/registry/contributor-accounts/pages/contributor-account-predormant-list.page";
import {RevisionCodeEffects} from "@app/registry/revision-codes/store/revision-code.effect";
import {RevisionCodeAutocomplete} from "@app/registry/revision-codes/components/revision-code.autocomplete";
import {RevisionCodeListPage} from "@app/registry/revision-codes/pages/revision-code-list.page";
import {RevisionCodeEditorDialog} from "@app/registry/revision-codes/components/revision-code-editor.dialog";
import {
    ContributorAccountAllocationSelect
} from "@app/registry/contributor-accounts/components/contributor-account-allocation.select";
import {ContributorAccountAllocationPipe} from "@app/shared/pipes/contributor-account-allocation.pipe";
import {ContributorStatusSelect} from "@app/registry/contributors/components/contributor-status.select";
import {ContributorStatusPipe} from "@app/shared/pipes/contributor-status.pipe";
import {ContributorAccountTooltip} from "@app/registry/contributor-accounts/components/contributor-account.tooltip";
import {ContributorTooltip} from "@app/registry/contributors/components/contributor.tooltip";
import {ContributorServiceEffects} from "@app/registry/contributor-services/store/contributor-service.effect";
import {
    ContributorServiceAutocomplete
} from "@app/registry/contributor-services/components/contributor-service.autocomplete";
import {ContributorServiceTooltip} from "@app/registry/contributor-services/components/contributor-service.tooltip";
import {
    ContributorStatusStatusSelect
} from "@app/registry/contributor-services/components/contributor-service-status.select";
import {ContributorServiceListPage} from "@app/registry/contributor-services/pages/contributor-service-list.page";
import {ContributorServiceDetailPage} from "@app/registry/contributor-services/pages/contributor-service-detail.page";
import {
    ContributorAccountStatusSelect
} from "@app/registry/contributor-accounts/components/contributor-account-status.select";
import {ContributorAccountStatusPipe} from "@app/shared/pipes/contributor-account-status.pipe";
import {ContributorServiceStatusPipe} from "@app/shared/pipes/contributor-service-status.pipe";
import {ContributorAccountSlider} from "@app/registry/contributor-accounts/components/contributor-account.slider";
import {LayoutModule} from "@angular/cdk/layout";
import {DischargeCodeEffects} from "@app/registry/discharge-codes/store/discharge-code.effect";
import {EosCodeEffects} from "@app/registry/eos-codes/store/eos-code.effect";
import {DischargeCodeEditorDialog} from "@app/registry/discharge-codes/components/discharge-code-editor.dialog";
import {DischargeCodeListPage} from "@app/registry/discharge-codes/pages/discharge-code-list.page";
import {EosCodeAutocomplete} from "@app/registry/eos-codes/components/eos-code.autocomplete";
import {EosCodeEditorDialog} from "@app/registry/eos-codes/components/eos-code-editor.dialog";
import {EosCodeListPage} from "@app/registry/eos-codes/pages/eos-code-list.page";
import {TranslateModule} from "@ngx-translate/core";
import {
    ContributorServiceServiceDeclarationEditorDialog
} from "@app/registry/contributor-services/components/contributor-service-service-declaration-editor.dialog";
import {
    ContributorServiceHealthDeclarationEditorDialog
} from "@app/registry/contributor-services/components/contributor-service-health-declaration-editor.dialog";
import {DischargeCodeAutocomplete} from "@app/registry/discharge-codes/components/discharge-code.autocomplete";
import {ContributorAuditViewerDialog} from "@app/registry/contributors/components/contributor-audit-viewer.dialog";
import {
    ContributorServiceAuditViewerDialog
} from "@app/registry/contributor-services/components/contributor-service-audit-viewer.dialog";
import {
    ContributorAccountAuditViewerDialog
} from "@app/registry/contributor-accounts/components/contributor-account-audit-viewer.dialog";
import {ContributorServiceSelect} from "@app/registry/contributors/components/contributor-service.select";
import {
    ContributorRevisionVerifyPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-verify.page";
import {BankruptcyStatusSelect} from "@app/registry/contributors/components/bankruptcy-status.select";
import {
    ContributorBankruptcyEditorDialog
} from "@app/registry/contributors/components/contributor-bankruptcy-editor.dialog";
import {ContributionTypeSelect} from "@app/registry/contribution-codes/components/contribution-type.select";
import {
    ContributorRevisionRegisterPage
} from "@app/registry/contributor-revisions/pages/workflow/contributor-revision-register.page";
import {
    ContributionRevisionReportPage
} from "@app/registry/contribution-revisions/pages/inbox/contribution-revision-report.page";
import {
    ContributorRevisionReportPage
} from "@app/registry/contributor-revisions/pages/inbox/contributor-revision-report.page";
import {InstructionCodeEffects} from "@app/registry/instruction-codes/store/instruction-code.effect";
import {InstructionCodeListPage} from "@app/registry/instruction-codes/pages/instruction-code-list.page";
import {InstructionCodeAutocomplete} from "@app/registry/instruction-codes/components/instruction-code.autocomplete";
import {InstructionCodeEditorDialog} from "@app/registry/instruction-codes/components/instruction-code-editor.dialog";
import {
    ContributionInstructionTypeSelect
} from "@app/registry/contribution-instructions/components/contribution-instruction-type.select";
import {
    ContributionInstructionActionSelect
} from "@app/registry/contribution-instructions/components/contribution-instruction-action.select";
import {
    ContributionRevisionRegisterPage
} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-register.page";
import {
    ContributionRevisionCheckPage
} from "@app/registry/contribution-revisions/pages/workflow/contribution-revision-check.page";
import {
    ContributionInstructionListPage
} from "@app/registry/contribution-instructions/pages/contribution-instruction-list.page";
import {
    ContributionInstructionEffects
} from "@app/registry/contribution-instructions/store/contribution-instruction.effect";
import {RevisionCodeDropdown} from "@app/registry/revision-codes/components/revision-code.dropdown";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        LayoutModule,
        TranslateModule,
        RegistryRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            SectionCodeEffects,
            UnitCodeEffects,
            RankCodeEffects,
            RevisionCodeEffects,
            InstructionCodeEffects,
            DischargeCodeEffects,
            EosCodeEffects,
            ContributionCodeEffects,
            ContributorEffects,
            ContributorServiceEffects,
            ContributorAccountEffects,
            ContributionInstructionEffects,
            ContributorRevisionEffects,
            ContributionRevisionEffects,
        ]),
    ],
    declarations: [
        // discharge code
        DischargeCodeAutocomplete,
        DischargeCodeEditorDialog,
        DischargeCodeListPage,
        // eos code
        EosCodeAutocomplete,
        EosCodeEditorDialog,
        EosCodeListPage,
        // section
        SectionCodeAutocomplete,
        SectionCodeListPage,
        SectionCodeEditorDialog,
        // unit
        UnitCodeAutocomplete,
        UnitCodeListPage,
        UnitCodeEditorDialog,
        // rank
        RankCodeAutocomplete,
        RankCodeListPage,
        RankCodeEditorDialog,
        // dormant
        RevisionCodeDropdown,
        RevisionCodeAutocomplete,
        RevisionCodeListPage,
        RevisionCodeEditorDialog,
        // instruction
        InstructionCodeAutocomplete,
        InstructionCodeListPage,
        InstructionCodeEditorDialog,
        // contributor code
        ContributionTypeSelect,
        ContributionCodeAutocomplete,
        ContributionCodeListPage,
        ContributionCodeLookup,
        ContributionCodeEditorDialog,
        // contribution instruction
        ContributionInstructionListPage,
        // contributor
        BankruptcyStatusSelect,
        ContributorBankruptcyEditorDialog,
        ContributorAuditViewerDialog,
        ContributorTooltip,
        ContributorStatusSelect,
        ContributorServiceSelect,
        ContributorLookup,
        ContributorListPage,
        ContributorDetailPage,
        // contribution instruction
        ContributionInstructionTypeSelect,
        ContributionInstructionActionSelect,
        // contributor service
        ContributorServiceAuditViewerDialog,
        ContributorServiceAutocomplete,
        ContributorServiceTooltip,
        ContributorStatusStatusSelect,
        ContributorServiceListPage,
        ContributorServiceDetailPage,
        ContributorServiceServiceDeclarationEditorDialog,
        ContributorServiceHealthDeclarationEditorDialog,
        // contributor account
        ContributorAccountAuditViewerDialog,
        ContributorAccountStatusSelect,
        ContributorAccountTooltip,
        ContributorAccountSlider,
        ContributorAccountAllocationSelect,
        ContributorAccountEntryTable,
        ContributorAccountAutocomplete,
        ContributorAccountListPage,
        ContributorAccountDetailPage,
        ContributorAccountPredormantListPage,
        ContributorAccountDormantListPage,
        // todo: detail, list
        //contributor revision
        ContributorRevisionReportPage,
        ContributorRevisionTypeSelect,
        ContributorRevisionInboxPage,
        ContributorRevisionWorkflowPage,
        ContributorRevisionSidebar,
        ContributorRevisionAssignedTaskPage,
        ContributorRevisionPooledTaskPage,
        ContributorRevisionArchivedRecordPage,
        ContributorRevisionPage,
        ContributorRevisionTaskPage,
        ContributorRevisionTaskStarterPage,
        ContributorRevisionDraftPage,
        ContributorRevisionRegisterPage,
        ContributorRevisionVerifyPage,
        ContributorRevisionTaskDetailPage,
        ContributorRevisionWorkflowPage,
        ContributorRevisionRecordDetailPage,
        ContributorRevisionEditorDialog,
        // contribution revision
        ContributionRevisionReportPage,
        ContributionRevisionActionSelect,
        ContributionRevisionTypeSelect,
        ContributionRevisionActionSelect,
        ContributionRevisionEditorDialog,
        ContributionRevisionInboxPage,
        ContributionRevisionWorkflowPage,
        ContributionRevisionSidebar,
        ContributionRevisionAssignedTaskPage,
        ContributionRevisionPooledTaskPage,
        ContributionRevisionArchivedRecordPage,
        ContributionRevisionPage,
        ContributionRevisionTaskPage,
        ContributionRevisionTaskStarterPage,
        ContributionRevisionDraftPage,
        ContributionRevisionRegisterPage,
        ContributionRevisionCheckPage,
        ContributionRevisionTaskDetailPage,
        ContributionRevisionRecordDetailPage,
    ],
    exports: [
        ContributorLookup,
        ContributorTooltip,
        ContributionCodeAutocomplete,
        RevisionCodeAutocomplete,
        ContributorAccountStatusSelect,
        ContributorAccountTooltip,
        ContributorAccountAutocomplete,
        ContributorAccountAllocationSelect,
        ContributorAccountTooltip,
        ContributorTooltip,
        DischargeCodeAutocomplete,
        EosCodeAutocomplete,
    ],
    providers: [
        ContributorStatusPipe,
        ContributorServiceStatusPipe,
        ContributorAccountStatusPipe,
        ContributorAccountAllocationPipe,
        ContributorAccountJournalCategoryPipe,
        ContributorRevisionTypePipe,
        ContributorRevisionActionPipe,
        ContributionRevisionTypePipe,
        ContributionRevisionActionPipe,
        RegistryService
    ]
})
export class RegistryModule {
    constructor() {
    }
}
