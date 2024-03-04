import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {BusinessDayCalendarPage} from "@app/maintenance/business-days/pages/business-day-calendar.page";
import {EventListPage} from "@app/maintenance/events/pages/event-list.page";
import {EventDetailPage} from "@app/maintenance/events/pages/event-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
        {
            path: 'days',
            data: {breadcrumb: 'Calendar'},
            component: BusinessDayCalendarPage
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
