import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {ContributionListPage} from "@app/deposit/contributions/pages/contribution-list.page";
import {ContributionChannelListPage} from "@app/deposit/contribution-channels/pages/contribution-channel-list.page";
import {
    ContributionChannelProcessorListPage
} from "@app/deposit/contribution-channel-processors/pages/contribution-channel-processor-list.page";
import {
    ContributionChannelProcessorDetailPage
} from "@app/deposit/contribution-channel-processors/pages/contribution-channel-processor-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'contributions',
            data: {breadcrumb: 'Contribution List'},
            component: ContributionListPage
        },
        {
            path: 'contribution-channel-processors',
            data: {breadcrumb: 'Contribution Channel Processor List'},
            component: ContributionChannelProcessorListPage
        },
        {
            path: 'contribution-channel-processors/:uuid',
            data: {breadcrumb: 'Contribution Channel Processor Detail'},
            component: ContributionChannelProcessorDetailPage
        },
        {
            path: 'contribution-channels',
            data: {breadcrumb: 'Contribution Channel List'},
            component: ContributionChannelListPage
        },
    ])],
    exports: [RouterModule]
})
export class DepositRoutingModule {
}
