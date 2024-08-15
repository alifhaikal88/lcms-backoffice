import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {HousingWithdrawalPage} from "@app/withdrawal/housing-withdrawals/pages/workflow/housing-withdrawal.page";
import {
    completeHousingWithdrawalTaskAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeHousingWithdrawalTaskAction,
    uploadWithdrawalDocumentsAction
} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.action";
import {selectHousingWithdrawal,} from "@app/withdrawal/housing-withdrawals/store/housing-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {Attachment} from "@app/storage/models/attachment.model";
import {noop} from "rxjs";

@UntilDestroy()
@Component({
    selector: 'lcms-housing-withdrawal-draft-page',
    templateUrl: './housing-withdrawal-draft.page.html',
})
export class HousingWithdrawalDraftPage extends HousingWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.housingWithdrawal$ = this.store.pipe(select(selectHousingWithdrawal));
        this.housingWithdrawal$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.housingWithdrawal);
            this.housingWithdrawal = withdrawal;
            if (this.housingWithdrawal && this.housingWithdrawal.referenceNo) {
                this.store.dispatch(findWithdrawalDocumentsAction(this.housingWithdrawal));
                this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.housingWithdrawal));
                this.store.dispatch(findWithdrawalTransactionsAction(this.housingWithdrawal));
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });
    }

    override ngAfterViewInit() {
    }

    initializePrintMenu() {
        this.printMenuItems = [
            {
                id: 'print',
                label: 'Print',
                command: (e) => noop
            },
            {
                id: 'print',
                label: 'Print',
                command: (e) => noop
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
            {
                id: 'pickup',
                label: 'Pickup',
                command: (e) => this.doPickup()
            },
            {
                id: 'compare',
                label: 'Doc vs Data',
                command: (e) => this.doPickup()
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

    doPickup(): void {
        this.store.dispatch(pickupWithdrawalDocumentAction(this.housingWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }

    upload(attachment: Attachment) {
        this.store.dispatch(uploadWithdrawalDocumentsAction({
            attachment: attachment,
            withdrawal: this.housingWithdrawal
        }));
    }
}
