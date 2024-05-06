import {AfterViewInit, Component, OnInit} from '@angular/core';
import {DividendCalculationPage} from '@app/dividend/dividend-calculations/pages/workflow/dividend-calculation.page';
import {
    findDividendCalculationCandidateSummariesAction,
    findDividendCalculationOptionsAction,
    findDividendCalculationPayoutSummariesAction,
    runDividendCalculationOptionAction,
    selectDividendCalculationOptionAction
} from '@app/dividend/dividend-calculations/store/dividend-calculation.action';
import {ContextMenu} from 'primeng/contextmenu';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {DividendCalculationOption} from "@app/shared/models/dividend-calculation-option.model";

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-calculation-draft-page',
    templateUrl: './dividend-calculation-draft.page.html',
})
export class DividendCalculationDraftPage extends DividendCalculationPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.dividendCalculation$.pipe(untilDestroyed(this)).subscribe(calculation => {
            console.log(this.dividendCalculation);
            this.dividendCalculation = calculation;
            if (this.dividendCalculation && this.dividendCalculation.referenceNo) {
                this.store.dispatch(findDividendCalculationCandidateSummariesAction(this.dividendCalculation));
                this.store.dispatch(findDividendCalculationPayoutSummariesAction(this.dividendCalculation));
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

    runOption(option: DividendCalculationOption) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(runDividendCalculationOptionAction({
                    calculation: this.dividendCalculation,
                    option: option
                }));
            }
        });
    }

    selectOption(option: DividendCalculationOption) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(selectDividendCalculationOptionAction({
                    calculation: this.dividendCalculation,
                    option: option
                }));
            }
        });
    }

    downloadOrder() {
    }
}
