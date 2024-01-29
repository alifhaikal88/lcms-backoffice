import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/registry/registry.state';
import {DashboardService} from "@app/services/dashboard.service";
import {DashboardRoutingModule} from "@app/dashboard/dashboard.route";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        DashboardRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
        ]),
    ],
    declarations: [
    ],
    exports: [],
    providers: [
        DashboardService
    ]
})
export class DashboardModule {
    constructor() {
    }
}
