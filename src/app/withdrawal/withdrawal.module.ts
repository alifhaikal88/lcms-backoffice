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

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        WithdrawalRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            HajjWithdrawalEffects,
        ]),
    ],
    declarations: [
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
