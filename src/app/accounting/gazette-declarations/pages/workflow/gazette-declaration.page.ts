import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {GazetteDeclaration, GazetteDeclarationTaskSummary} from '@app/shared/models/gazette-declaration.model';
import {AccountingService} from '@app/services/accounting.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {
    addGazetteDeclarationTransactionAction,
    deleteGazetteDeclarationTransactionAction,
    updateGazetteDeclarationAction, updateGazetteDeclarationTransactionAction,
} from "@app/accounting/gazette-declarations/store/gazette-declaration.action";
import {
    selectGazetteDeclarationTransactions
} from "@app/accounting/gazette-declarations/store/gazette-declaration.selector";
import {GazetteDeclarationAccount} from "@app/shared/models/gazette-declaration-account.model";
import {GazetteDeclarationVoucher} from "@app/shared/models/gazette-declaration-voucher.model";
import {
    GazetteDeclarationTransaction
} from "@app/shared/models/gazette-declaration-transaction.model";

@UntilDestroy()
@Component({
    selector: 'lcms-gazette-declaration-page',
    template: ''
})
export class GazetteDeclarationPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() gazetteDeclarationTask!: GazetteDeclarationTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    gazetteDeclaration$!: Observable<GazetteDeclaration>;
    gazetteDeclaration: GazetteDeclaration | null;
    gazetteDeclarationAccounts$!: Observable<GazetteDeclarationAccount[]>;
    gazetteDeclarationVouchers$!: Observable<GazetteDeclarationVoucher[]>;
    gazetteDeclarationTransactions$!: Observable<GazetteDeclarationTransaction[]>;
    displayEditorDialog = false;
    displayTransactionEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    selectedTransaction: GazetteDeclarationTransaction | null = null;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states: any[] = [];

    constructor(public confirmationService: ConfirmationService,
                public paymentService: AccountingService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.gazetteDeclaration = null;
        this.gazetteDeclarationTransactions$ = this.store.pipe(select(selectGazetteDeclarationTransactions));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryGazetteDeclarationTaskAction({
        //         taskId: this.GazetteDeclarationTask.taskId,
        //         body: {queryComment: val.queryComment, flowStateCandidate: val.flowStateCandidate}
        //     })
        // );
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(gazetteDeclaration: GazetteDeclaration) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateGazetteDeclarationAction(gazetteDeclaration));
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

    editTransaction(transaction: GazetteDeclarationTransaction) {
        this.selectedTransaction = transaction;
        this.showTransactionEditor();
    }

    showTransactionEditor(): void {
        this.displayTransactionEditorDialog = true;
    }

    hideTransactionEditor(): void {
        this.displayTransactionEditorDialog = false;
    }

    onAddTransaction(transaction: GazetteDeclarationTransaction): void {
        this.store.dispatch(addGazetteDeclarationTransactionAction({
            declaration: this.gazetteDeclaration,
            transaction: transaction
        }));
    }

    onUpdateTransaction(transaction: GazetteDeclarationTransaction): void {
        this.store.dispatch(updateGazetteDeclarationTransactionAction({
            declaration: this.gazetteDeclaration,
            transaction: transaction
        }));
    }

    onDeleteTransaction(transaction: GazetteDeclarationTransaction): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete transaction',
            accept: () => {
                this.store.dispatch(deleteGazetteDeclarationTransactionAction({
                    declaration: this.gazetteDeclaration,
                    transaction: transaction
                }));
                this.hideTransactionEditor();
            }
        });
    }

    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['payment/gazette-declarations/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

