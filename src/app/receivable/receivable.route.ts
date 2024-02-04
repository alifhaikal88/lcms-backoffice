import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ContributionListPage} from "@app/receivable/contributions/pages/contribution-list.page";
import {ContributionChannelListPage} from "@app/receivable/contribution-channels/pages/contribution-channel-list.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'contributions',
            data: {breadcrumb: 'Contribution List'},
            component: ContributionListPage
        },
        {
            path: 'contribution-channels',
            data: {breadcrumb: 'Contribution Channel List'},
            component: ContributionChannelListPage
        },
    ])],
    exports: [RouterModule]
})
export class ReceivableRoutingModule {
}
