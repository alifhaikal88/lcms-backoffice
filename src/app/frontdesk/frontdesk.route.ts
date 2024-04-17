import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ContributorDetailPage} from "@app/frontdesk/registry/pages/contributor-detail.page";
import {ContributorAccountDetailPage} from "@app/frontdesk/registry/pages/contributor-account-detail.page";
import {ContributorListPage} from "@app/frontdesk/registry/pages/contributor-list.page";
import {ProgramWithdrawalStepPage} from "@app/frontdesk/withdrawals/pages/program-withdrawal.step.page";
import {ProgramWithdrawalTaskPage} from "@app/frontdesk/withdrawals/pages/program-withdrawal-task.page";
import {WithdrawalTrackerPage} from "@app/frontdesk/withdrawals/pages/withdrawal-tracker.page";
import {ContributionRevisionTrackerPage} from "@app/frontdesk/registry/pages/contribution-revision-tracker.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'contributors',
            component: ContributorListPage,
        },
        {
            path: 'contributors/:uuid',
            component: ContributorDetailPage,
        },
        {
            path: 'contributor-accounts/:uuid',
            component: ContributorAccountDetailPage,
        },
        {
            path: 'contribution-revision-trackers',
            component: ContributionRevisionTrackerPage,
        },
        {
            path: 'program-withdrawal-step',
            component: ProgramWithdrawalStepPage,
        },
        {
            path: 'withdrawal-trackers',
            component: WithdrawalTrackerPage,
        },
        {
            path: 'program-withdrawal-tasks/:taskId',
            component: ProgramWithdrawalTaskPage,
        },
    ])],
    exports: [RouterModule]
})
export class FrontdeskRoutingModule {
}
