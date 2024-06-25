import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/maintenance/maintenance.state';
import {MaintenanceService} from "@app/services/maintenance.service";
import {MaintenanceRoutingModule} from "@app/maintenance/maintenance.route";
import {DayEffects} from "@app/maintenance/business-days/store/business-day.effect";
import {BusinessDayCalendarPage} from "@app/maintenance/business-days/pages/business-day-calendar.page";
import {BusinessDayEditorDialog} from "@app/maintenance/business-days/components/business-day-editor.dialog";
import {BusinessDayTypeSelect} from "@app/maintenance/business-days/components/business-day-type.select";
import {BusinessDayTypePipePipe} from "@app/shared/pipes/business-day-type.pipe";
import {EventEffects} from "@app/maintenance/events/store/event.effect";
import {EventEditorDialog} from "@app/maintenance/events/components/event-editor.dialog";
import {EventListPage} from "@app/maintenance/events/pages/event-list.page";
import {EventDetailPage} from "@app/maintenance/events/pages/event-detail.page";
import {RegistryModule} from "@app/registry/registry.module";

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
        RegistryModule,
    ],
    declarations: [
        BusinessDayEditorDialog,
        BusinessDayCalendarPage,
        BusinessDayTypeSelect,
        EventEditorDialog,
        EventListPage,
        EventDetailPage,
    ],
    exports: [],
    providers: [
        BusinessDayTypePipePipe,
        MaintenanceService
    ]
})
export class MaintenanceModule {
    constructor() {
    }
}
