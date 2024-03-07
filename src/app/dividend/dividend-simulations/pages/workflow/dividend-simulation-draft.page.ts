import {AfterViewInit, Component, OnInit} from '@angular/core';
import {DividendSimulationPage} from '@app/dividend/dividend-simulations/pages/workflow/dividend-simulation.page';
import {
    completeDividendSimulationTaskAction,
    removeDividendSimulationTaskAction
} from '@app/dividend/dividend-simulations/store/dividend-simulation.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {selectDividendSimulation,} from '@app/dividend/dividend-simulations/store/dividend-simulation.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-simulation-draft-page',
    templateUrl: './dividend-simulation-draft.page.html',
})
export class DividendSimulationDraftPage extends DividendSimulationPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.dividendSimulation$ = this.store.pipe(select(selectDividendSimulation));
        // this.dividendSimulationTransactions$ = this.store.pipe(select(selectDividendSimulationTransactions));

        this.dividendSimulation$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.dividendSimulation);
            this.dividendSimulation = journal;
            if (this.dividendSimulation && this.dividendSimulation.referenceNo) {
                // this.store.dispatch(findDividendSimulationTransactionsAction(this.dividendSimulation));
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });

        this.states = [
            {status: 'DRAFT', current: false},
            {status: 'REGISTER', current: true},
            {status: 'APPROVE', current: false}
        ];
    }

    override ngAfterViewInit() {
    }

    initializePrintMenu() {
        this.printMenuItems = [
            {
                id: 'print',
                label: 'Print',
                command: (e) => this.downloadOrder()
            },
        ];
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'removeTask',
                label: 'Remove Task',
                command: (e) => this.removeTask({removeComment: 'Removed'})
            },
            {
                id: 'edit',
                label: 'Edit',
                command: (e) => this.showEditorDialog()
            },
        ];
    }

    setupActionMenu() {
    }


    onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
        event.stopPropagation();
        event.preventDefault();
        if (contextMenu?.model?.length !== 0) {
            contextMenu?.show(event);
        }
    }

    downloadOrder() {
    }

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeDividendSimulationTaskAction({taskId: this.dividendSimulationTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeDividendSimulationTaskAction({taskId: this.dividendSimulationTask.taskId, body: val}));
            }
        });
    }

}
