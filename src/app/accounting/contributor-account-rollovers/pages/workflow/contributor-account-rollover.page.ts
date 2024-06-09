import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {
    ContributorAccountRollover,
    ContributorAccountRolloverTaskSummary
} from '@app/shared/models/contributor-account-rollover.model';
import {AccountingService} from '@app/services/accounting.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    addContributorAccountRolloverTransactionAction,
    deleteContributorAccountRolloverTransactionAction,
    updateContributorAccountRolloverAction,
    updateContributorAccountRolloverTransactionAction
} from '@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.action';
import {
    selectContributorAccountRolloverTransactions
} from "@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.selector";
import {ContributorAccountRolloverTransaction} from "@app/shared/models/contributor-account-rollover-transaction.model";
import {FlowState} from "@app/shared/models/flow-state.enum";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-rollover-page',
    template: ''
})
export class ContributorAccountRolloverPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() contributorAccountRolloverTask!: ContributorAccountRolloverTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    contributorAccountRollover$!: Observable<ContributorAccountRollover>;
    contributorAccountRollover: ContributorAccountRollover | null;
    contributorAccountRolloverTransactions$!: Observable<ContributorAccountRolloverTransaction[]>;
    displayEditorDialog = false;
    displayEntryEditorDialog = false;
    displayTransactionEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    selectedTransaction: ContributorAccountRolloverTransaction | null = null;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states = [FlowState.DRAFTED, FlowState.REGISTERED, FlowState.VERIFIED, FlowState.APPROVED];

    constructor(public confirmationService: ConfirmationService,
                public accountingService: AccountingService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.contributorAccountRollover = null;
        this.contributorAccountRolloverTransactions$ = this.store.pipe(select(selectContributorAccountRolloverTransactions));
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(rollover: ContributorAccountRollover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributorAccountRolloverAction(rollover));
            }
        });
    }


    showAboutDialog() {
        this.displayAboutDialog = true;
    }

    hideAboutDialog() {
        this.displayAboutDialog = false;
    }

    showRemoveDialog() {
        this.displayRemoveDialog = true;
    }

    hideRemoveDialog() {
        this.displayRemoveDialog = false;
    }

    showQueryDialog() {
        this.displayQueryDialog = true;
    }

    hideQueryDialog() {
        this.displayQueryDialog = false;
    }

    addTransaction() {
        this.selectedTransaction = null;
        this.showTransactionEditor();
    }

    editTransaction(transaction: ContributorAccountRolloverTransaction) {
        this.selectedTransaction = transaction;
        this.showTransactionEditor();
    }

    showTransactionEditor(): void {
        this.displayTransactionEditorDialog = true;
    }

    hideTransactionEditor(): void {
        this.displayTransactionEditorDialog = false;
    }

    onAddTransaction(transaction: ContributorAccountRolloverTransaction): void {
        this.store.dispatch(addContributorAccountRolloverTransactionAction({
            rollover: this.contributorAccountRollover,
            transaction: transaction
        }));
    }

    onUpdateTransaction(transaction: ContributorAccountRolloverTransaction): void {
        this.store.dispatch(updateContributorAccountRolloverTransactionAction({
            rollover: this.contributorAccountRollover,
            transaction: transaction
        }));
    }

    onDeleteTransaction(transaction: ContributorAccountRolloverTransaction): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete transaction',
            accept: () => {
                this.store.dispatch(deleteContributorAccountRolloverTransactionAction({
                    rollover: this.contributorAccountRollover,
                    transaction
                }));
                this.hideTransactionEditor();
            }
        });
    }

    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['accounting/contributor-account-rollovers/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

