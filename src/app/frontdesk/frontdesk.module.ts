import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {FrontdeskService} from "@app/services/frontdesk.service";
import {FrontdeskRoutingModule} from "@app/frontdesk/frontdesk.route";
import {CommonModule} from "@app/common/common.module";
import {DummyService} from "@app/services/dummy.service";
import {WithdrawalEffects} from "@app/frontdesk/withdrawals/store/withdrawal.effect";
import {RegistryEffects} from "@app/frontdesk/registry/store/registry.effect";
import {WithdrawalModule} from "@app/withdrawal/withdrawal.module";
import {ContributorAccountDetailPage} from "@app/frontdesk/registry/pages/contributor-account-detail.page";
import {ContributorDetailPage} from "@app/frontdesk/registry/pages/contributor-detail.page";
import {ContributorListPage} from "@app/frontdesk/registry/pages/contributor-list.page";
import {FEATURE_NAME, reducers} from "@app/frontdesk/frontdesk.state";
import {ProgramWithdrawalStepPage} from "@app/frontdesk/withdrawals/pages/program-withdrawal.step.page";
import {ProgramWithdrawalTaskPage} from "@app/frontdesk/withdrawals/pages/program-withdrawal-task.page";
import {WithdrawalTrackerPage} from "@app/frontdesk/withdrawals/pages/withdrawal-tracker.page";
import {ContributionRevisionTrackerPage} from "@app/frontdesk/registry/pages/contribution-revision-tracker.page";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        WithdrawalModule,
        FrontdeskRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            RegistryEffects,
            WithdrawalEffects,
        ]),
    ],
    declarations: [
        ContributionRevisionTrackerPage,
        ContributorListPage,
        ContributorDetailPage,
        ContributorAccountDetailPage,
        WithdrawalTrackerPage,
        ProgramWithdrawalStepPage,
        ProgramWithdrawalTaskPage,
    ],
    exports: [],
    providers: [
        FrontdeskService,
        DummyService,
    ]
})
export class FrontdeskModule {
    constructor() {
    }
}
