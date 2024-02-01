import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {FEATURE_NAME, reducers} from '@app/registry/registry.state';
import {DashboardService} from "@app/services/dashboard.service";
import {DashboardRoutingModule} from "@app/dashboard/dashboard.route";
import {CommonModule} from "@app/common/common.module";
import {DashboardPage} from "@app/dashboard/pages/dashboard.page";
import {DummyService} from "@app/services/dummy.service";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        DashboardRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([]),
    ],
    declarations: [
        DashboardPage,
    ],
    exports: [],
    providers: [
        DashboardService,
        DummyService,
    ]
})
export class DashboardModule {
    constructor() {
    }
}
