import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {HajjWithdrawalTaskDetailPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-task-detail.page";
import {HajjWithdrawalTaskNewPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-task-new.page";
import {HajjWithdrawalPooledTaskPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-pooled-task.page";
import {HajjWithdrawalAssignedTaskPage} from "@app/withdrawal/hajj-withdrawals/pages/workflow/hajj-withdrawal-assigned-task.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'hajj-withdrawals',
            component: HajjWithdrawalAssignedTaskPage,
        },
        {
            path: 'hajj-withdrawals/assigned',
            component: HajjWithdrawalAssignedTaskPage,
        },
        {
            path: 'hajj-withdrawals/pooled',
            component: HajjWithdrawalPooledTaskPage,
        },
        {
            path: 'hajj-withdrawals/task/new',
            component: HajjWithdrawalTaskNewPage,
        },
        {
            path: 'hajj-withdrawals/task/:taskId',
            component: HajjWithdrawalTaskDetailPage,
        },

    ])],
    exports: [RouterModule]
})
export class WithdrawalRoutingModule {
}
