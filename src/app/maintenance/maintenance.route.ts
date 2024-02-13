import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {DayCalendarPage} from "@app/maintenance/days/pages/day-calendar.page";
import {EventListPage} from "@app/maintenance/events/pages/event-list.page";
import {EventDetailPage} from "@app/maintenance/events/pages/event-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'days',
            data: {breadcrumb: 'Calendar'},
            component: DayCalendarPage
        },
        {
            path: 'events',
            data: {breadcrumb: 'Event List'},
            component: EventListPage
        },
        {
            path: 'events/:code',
            data: {breadcrumb: 'Event Detail'},
            component: EventDetailPage
        },
    ])],
    exports: [RouterModule]
})
export class MaintenanceRoutingModule {
}
