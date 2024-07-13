import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {PartnerGarnishment, PartnerGarnishmentTaskSummary} from '@app/shared/models/partner-garnishment.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {PartnerGarnishmentTransaction} from "@app/shared/models/partner-garnishment-transaction.model";
import {PaymentService} from "@app/services/payment.service";
import {
    selectPartnerGarnishmentTransactions
} from "@app/payment/partner-garnishments/store/partner-garnishment.selector";
import {
    addPartnerGarnishmentTransactionAction, deletePartnerGarnishmentTransactionAction,
    updatePartnerGarnishmentAction, updatePartnerGarnishmentTransactionAction
} from "@app/payment/partner-garnishments/store/partner-garnishment.action";

@UntilDestroy()
@Component({
    selector: 'lcms-partner-garnishment-page',
    template: ''
})
export class PartnerGarnishmentPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() partnerGarnishmentTask!: PartnerGarnishmentTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    partnerGarnishment$!: Observable<PartnerGarnishment>;
    partnerGarnishment: PartnerGarnishment | null;
    partnerGarnishmentTransactions$!: Observable<PartnerGarnishmentTransaction[]>;
    displayEditorDialog = false;
    displayTransactionEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    selectedTransaction: PartnerGarnishmentTransaction | null = null;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states: any[] = [];

    constructor(public confirmationService: ConfirmationService,
                public paymentService: PaymentService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.partnerGarnishment = null;
        this.partnerGarnishmentTransactions$ = this.store.pipe(select(selectPartnerGarnishmentTransactions));
    }

    ngOnInit() {
    }

    queryTask(val: TaskQuerier) {
        // this.store.dispatch(
        //     queryPartnerGarnishmentTaskAction({
        //         taskId: this.PartnerGarnishmentTask.taskId,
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


    onUpdate(partnerGarnishment: PartnerGarnishment) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updatePartnerGarnishmentAction(partnerGarnishment));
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

    editTransaction(transaction: PartnerGarnishmentTransaction) {
        this.selectedTransaction = transaction;
        this.showTransactionEditor();
    }

    showTransactionEditor(): void {
        this.displayTransactionEditorDialog = true;
    }

    hideTransactionEditor(): void {
        this.displayTransactionEditorDialog = false;
    }

    onAddTransaction(transaction: PartnerGarnishmentTransaction): void {
        this.store.dispatch(addPartnerGarnishmentTransactionAction({
            garnishment: this.partnerGarnishment,
            transaction: transaction
        }));
    }

    onUpdateTransaction(transaction: PartnerGarnishmentTransaction): void {
        this.store.dispatch(updatePartnerGarnishmentTransactionAction({
            garnishment: this.partnerGarnishment,
            transaction: transaction
        }));
    }

    onDeleteTransaction(transaction: PartnerGarnishmentTransaction): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete transaction',
            accept: () => {
                this.store.dispatch(deletePartnerGarnishmentTransactionAction({
                    garnishment: this.partnerGarnishment,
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
        this.router.navigate(['garnishment/partner-garnishments/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

