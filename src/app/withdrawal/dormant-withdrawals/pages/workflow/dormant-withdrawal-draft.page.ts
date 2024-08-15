import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {DormantWithdrawalPage} from "@app/withdrawal/dormant-withdrawals/pages/workflow/dormant-withdrawal.page";
import {
    completeDormantWithdrawalTaskAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeDormantWithdrawalTaskAction,
    uploadWithdrawalDocumentsAction
} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.action";
import {selectDormantWithdrawal,} from "@app/withdrawal/dormant-withdrawals/store/dormant-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {Attachment} from "@app/storage/models/attachment.model";
import {noop} from "rxjs";
@UntilDestroy()
@Component({
    selector: 'lcms-dormant-withdrawal-draft-page',
    templateUrl: './dormant-withdrawal-draft.page.html',
})
export class DormantWithdrawalDraftPage extends DormantWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.dormantWithdrawal$ = this.store.pipe(select(selectDormantWithdrawal));
        this.dormantWithdrawal$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.dormantWithdrawal);
            this.dormantWithdrawal = withdrawal;
            if (this.dormantWithdrawal && this.dormantWithdrawal.referenceNo) {
                this.store.dispatch(findWithdrawalDocumentsAction(this.dormantWithdrawal));
                this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.dormantWithdrawal));
                this.store.dispatch(findWithdrawalTransactionsAction(this.dormantWithdrawal));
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
        this.store.dispatch(pickupWithdrawalDocumentAction(this.dormantWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }

    upload(attachment: Attachment) {
        this.store.dispatch(uploadWithdrawalDocumentsAction({
            attachment: attachment,
            withdrawal: this.dormantWithdrawal
        }));
    }

}
