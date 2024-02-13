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

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        DepositRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ContributionEffects,
            ContributionChannelEffects,
        ]),
    ],
    declarations: [
        ContributionListPage,
        ContributionEditorDialog,
        ContributionChannelCategorySelect,
        ContributionChannelListPage,
        ContributionChannelEditorDialog,
        ContributionChannelProcessorDrafterDialog,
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
