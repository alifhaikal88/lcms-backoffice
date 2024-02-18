import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/deposit/deposit.state';
import {DepositService} from "@app/services/deposit.service";
import {ContributionEffects} from "@app/deposit/contributions/state/contribution.effect";
import {ContributionListPage} from "@app/deposit/contributions/pages/contribution-list.page";
import {ContributionEditorDialog} from "@app/deposit/contributions/components/contribution-editor.dialog";
import {DepositRoutingModule} from "@app/deposit/deposit.route";
import {ContributionChannelListPage} from "@app/deposit/contribution-channels/pages/contribution-channel-list.page";
import {ContributionChannelEditorDialog} from "@app/deposit/contribution-channels/components/contribution-channel-editor.dialog";
import {ContributionChannelEffects} from "@app/deposit/contribution-channels/state/contribution-channel.effect";
import {
    ContributionChannelCategorySelect
} from "@app/deposit/contribution-channels/components/contribution-channel-category.select";
import {
    ContributionChannelProcessorDrafterDialog
} from "@app/deposit/contribution-channel-processors/components/contribution-channel-processor-drafter.dialog";
import {
    ContributionChannelProcessorListPage
} from "@app/deposit/contribution-channel-processors/pages/contribution-channel-processor-list.page";
import {
    ContributionChannelProcessorDetailPage
} from "@app/deposit/contribution-channel-processors/pages/contribution-channel-processor-detail.page";
import {
    ContributionChannelProcessorEffects
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.effect";
import {
    ContributionChannelAutocomplete
} from "@app/deposit/contribution-channels/components/contribution-channel.autocomplete";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        DepositRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ContributionEffects,
            ContributionChannelEffects,
            ContributionChannelProcessorEffects,
        ]),
    ],
    declarations: [
        ContributionListPage,
        ContributionEditorDialog,
        ContributionChannelCategorySelect,
        ContributionChannelAutocomplete,
        ContributionChannelListPage,
        ContributionChannelEditorDialog,
        ContributionChannelProcessorDrafterDialog,
        ContributionChannelProcessorListPage,
        ContributionChannelProcessorDetailPage,
    ],
    exports: [],
    providers: [
        DepositService
    ]
})
export class DepositModule {
    constructor() {
    }
}
