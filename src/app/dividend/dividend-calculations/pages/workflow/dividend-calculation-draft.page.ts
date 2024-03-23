import {AfterViewInit, Component, OnInit} from '@angular/core';
import {DividendCalculationPage} from '@app/dividend/dividend-calculations/pages/workflow/dividend-calculation.page';
import {
    findDividendCalculationCandidateSummariesAction,
    findDividendCalculationOptionsAction
} from '@app/dividend/dividend-calculations/store/dividend-calculation.action';
import {ContextMenu} from 'primeng/contextmenu';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-calculation-draft-page',
    templateUrl: './dividend-calculation-draft.page.html',
})
export class DividendCalculationDraftPage extends DividendCalculationPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.dividendCalculation$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.dividendCalculation);
            this.dividendCalculation = journal;
            if (this.dividendCalculation && this.dividendCalculation.referenceNo) {
                this.store.dispatch(findDividendCalculationCandidateSummariesAction(this.dividendCalculation));
                this.store.dispatch(findDividendCalculationOptionsAction(this.dividendCalculation));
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
}
