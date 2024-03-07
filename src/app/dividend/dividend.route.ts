import {NgModule} from '@angular/core';
import {RouterModule} from '@angular/router';
import {
    DividendSimulationInboxPage
} from "@app/dividend/dividend-simulations/pages/inbox/dividend-simulation-inbox.page";
import {
    DividendSimulationAssignedTaskPage
} from "@app/dividend/dividend-simulations/pages/inbox/dividend-simulation-assigned-task.page";
import {
    DividendSimulationPooledTaskPage
} from "@app/dividend/dividend-simulations/pages/inbox/dividend-simulation-pooled-task.page";
import {
    DividendSimulationArchivedRecordPage
} from "@app/dividend/dividend-simulations/pages/inbox/dividend-simulation-archived-record.page";
import {
    DividendSimulationWorkflowPage
} from "@app/dividend/dividend-simulations/pages/workflow/dividend-simulation-workflow.page";
import {
    DividendSimulationTaskStarterPage
} from "@app/dividend/dividend-simulations/pages/workflow/dividend-simulation-task-starter.page";
import {
    DividendSimulationTaskDetailPage
} from "@app/dividend/dividend-simulations/pages/workflow/dividend-simulation-task-detail.page";

@NgModule({
    imports: [RouterModule.forChild([
            {
                path: 'dividend-simulations/inbox',
                data: {breadcrumb: 'Contributor Journals'},
                component: DividendSimulationInboxPage,
                children: [
                    {
                        path: '',
                        redirectTo: 'assigned',
                        pathMatch: 'full'
                    },
                    {
                        path: 'assigned',
                        data: {breadcrumb: 'Assigned Tasks'},
                        component: DividendSimulationAssignedTaskPage,
                    },
                    {
                        path: 'pooled',
                        data: {breadcrumb: 'Pooled Tasks'},
                        component: DividendSimulationPooledTaskPage,
                    },
                    {
                        path: 'archived',
                        data: {breadcrumb: 'Archived Tasks'},
                        component: DividendSimulationArchivedRecordPage,
                    },
                ]

            },
            {
                path: 'dividend-simulations/workflow',
                data: {breadcrumb: 'Contributor Journals'},
                component: DividendSimulationWorkflowPage,
                children: [
                    {
                        path: 'new',
                        data: {breadcrumb: 'Start Task'},
                        component: DividendSimulationTaskStarterPage,
                    },
                    {
                        path: 'task/:taskId',
                        data: {breadcrumb: 'Task Detail'},
                        component: DividendSimulationTaskDetailPage,
                    },
                ]

            },
        ]
    )],
    exports: [RouterModule]
})
export class DividendRoutingModule {
}
