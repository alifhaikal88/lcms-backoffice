import {NgModule} from '@angular/core';
import {SharedModule} from '@app/shared/shared.module';
import {StoreModule} from '@ngrx/store';
import {EffectsModule} from '@ngrx/effects';
import {CommonModule} from '@app/common/common.module';
import {FEATURE_NAME, reducers} from '@app/dividend/dividend.state';
import {DividendService} from "@app/services/dividend.service";
import {DividendRoutingModule} from "@app/dividend/dividend.route";
import {
    DividendSimulationRecordDetailPage
} from "@app/dividend/dividend-simulations/pages/archive/dividend-simulation-record-detail.page";
import {
    DividendSimulationEditorDialog
} from "@app/dividend/dividend-simulations/components/dividend-simulation-editor.dialog";
import {DividendSimulationSidebar} from "@app/dividend/dividend-simulations/components/dividend-simulation.sidebar";
import {
    DividendSimulationInboxPage
} from "@app/dividend/dividend-simulations/pages/inbox/dividend-simulation-inbox.page";
import {
    DividendSimulationWorkflowPage
} from "@app/dividend/dividend-simulations/pages/workflow/dividend-simulation-workflow.page";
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
    DividendSimulationTaskStarterPage
} from "@app/dividend/dividend-simulations/pages/workflow/dividend-simulation-task-starter.page";
import {DividendSimulationPage} from "@app/dividend/dividend-simulations/pages/workflow/dividend-simulation.page";
import {
    DividendSimulationTaskPage
} from "@app/dividend/dividend-simulations/pages/workflow/dividend-simulation-task.page";
import {
    DividendSimulationTaskDetailPage
} from "@app/dividend/dividend-simulations/pages/workflow/dividend-simulation-task-detail.page";
import {
    DividendSimulationDraftPage
} from "@app/dividend/dividend-simulations/pages/workflow/dividend-simulation-draft.page";
import {RegistryModule} from "@app/registry/registry.module";
import {DividendSimulationEffects} from "@app/dividend/dividend-simulations/store/dividend-simulation.effect";
import {
    DividendSimulationCheckPage
} from "@app/dividend/dividend-simulations/pages/workflow/dividend-simulation-check.page";

@NgModule({
    imports: [
        SharedModule,
        CommonModule,
        RegistryModule,
        DividendRoutingModule,
        StoreModule.forFeature(FEATURE_NAME, reducers),
        EffectsModule.forFeature([
            DividendSimulationEffects,
        ]),
    ],
    declarations: [
        // dividend simulation
        DividendSimulationEditorDialog,
        DividendSimulationSidebar,
        DividendSimulationInboxPage,
        DividendSimulationWorkflowPage,
        DividendSimulationAssignedTaskPage,
        DividendSimulationPooledTaskPage,
        DividendSimulationArchivedRecordPage,
        DividendSimulationTaskStarterPage,
        DividendSimulationPage,
        DividendSimulationTaskPage,
        DividendSimulationTaskDetailPage,
        DividendSimulationDraftPage,
        DividendSimulationCheckPage,
        DividendSimulationRecordDetailPage,
    ],
    exports: [],
    providers: [
        DividendService
    ]
})
export class DividendModule {
    constructor() {
    }
}
