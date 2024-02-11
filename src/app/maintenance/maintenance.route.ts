import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {DayCalendarPage} from "@app/maintenance/days/pages/day-calendar.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'days',
            data: {breadcrumb: 'Calendar'},
            component: DayCalendarPage
        },
    ])],
    exports: [RouterModule]
})
export class MaintenanceRoutingModule {
}
