import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {EffectsModule} from '@ngrx/effects';
import {StoreModule} from '@ngrx/store';
import {SharedModule} from "@app/shared/shared.module";
import {ReportService} from "@app/services/report.service";
import {FEATURE_NAME, reducers} from "@app/report/report.state";
import {ReportEffects} from "@app/report/store/report.effect";


@NgModule({
    imports: [
        RouterModule,
        SharedModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            ReportEffects,
        ]),
    ],
    declarations: [
    ],
    exports: [],
    providers: [
        ReportService
    ]
})
export class ReportModule {
}
