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
import {EventEffects} from "@app/maintenance/events/state/event.effect";
import {EventEditorDialog} from "@app/maintenance/events/components/event-editor.dialog";
import {EventListPage} from "@app/maintenance/events/pages/event-list.page";
import {EventDetailPage} from "@app/maintenance/events/pages/event-detail.page";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        MaintenanceRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            DayEffects,
            EventEffects,
        ]),
    ],
    declarations: [
        DayEditorDialog,
        DayCalendarPage,
        DayTypeSelect,
        EventEditorDialog,
        EventListPage,
        EventDetailPage,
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
