import {AfterViewInit, Component, OnInit} from '@angular/core';
import {DividendCalculationPage} from '@app/dividend/dividend-calculations/pages/workflow/dividend-calculation.page';
import {
    completeDividendCalculationTaskAction,
    removeDividendCalculationTaskAction
} from '@app/dividend/dividend-calculations/store/dividend-calculation.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {selectDividendCalculation,} from '@app/dividend/dividend-calculations/store/dividend-calculation.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-calculation-check-page',
    templateUrl: './dividend-calculation-check.page.html',
})
export class DividendCalculationCheckPage extends DividendCalculationPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.dividendCalculation$ = this.store.pipe(select(selectDividendCalculation));
        // this.dividendCalculationTransactions$ = this.store.pipe(select(selectDividendCalculationTransactions));

        this.dividendCalculation$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.dividendCalculation);
            this.dividendCalculation = journal;
            if (this.dividendCalculation && this.dividendCalculation.referenceNo) {
                // this.store.dispatch(findDividendCalculationTransactionsAction(this.dividendCalculation));
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });

        this.states = [
            {status: 'CHECK', current: false},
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
}
