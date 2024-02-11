import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/maintenance/maintenance.state';
import {MaintenanceService} from "@app/services/maintenance.service";
import {MaintenanceRoutingModule} from "@app/maintenance/maintenance.route";
import {DayEffects} from "@app/maintenance/days/state/day.effect";
import {DayCalendarPage} from "@app/maintenance/days/pages/day-calendar.page";
import {DayEditorDialog} from "@app/maintenance/days/components/day-editor.dialog";
import {DayTypeSelect} from "@app/maintenance/days/components/day-type.select";
import {DayTypePipe} from "@app/shared/pipes/day-type.pipe";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        MaintenanceRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            DayEffects,
        ]),
    ],
    declarations: [
        DayEditorDialog,
        DayCalendarPage,
        DayTypeSelect,
    ],
    exports: [],
    providers: [
        DayTypePipe,
        MaintenanceService
    ]
})
export class MaintenanceModule {
    constructor() {
    }
}
