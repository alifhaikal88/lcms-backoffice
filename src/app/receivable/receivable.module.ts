import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/receivable/receivable.state';
import {ReceivableService} from "@app/services/receivable.service";
import {ContributionEffects} from "@app/receivable/contributions/state/contribution.effect";
import {ContributionListPage} from "@app/receivable/contributions/pages/contribution-list.page";
import {ContributionEditorDialog} from "@app/receivable/contributions/components/contribution-editor.dialog";
import {ReceivableRoutingModule} from "@app/receivable/receivable.route";
import {ContributionChannelListPage} from "@app/receivable/contribution-channels/pages/contribution-channel-list.page";
import {ContributionChannelEditorDialog} from "@app/receivable/contribution-channels/components/contribution-channel-editor.dialog";
import {ContributionChannelEffects} from "@app/receivable/contribution-channels/state/contribution-channel.effect";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        ReceivableRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ContributionEffects,
            ContributionChannelEffects,
        ]),
    ],
    declarations: [
        ContributionListPage,
        ContributionEditorDialog,
        ContributionChannelListPage,
        ContributionChannelEditorDialog,
    ],
    exports: [],
    providers: [
        ReceivableService
    ]
})
export class ReceivableModule {
    constructor() {
    }
}
