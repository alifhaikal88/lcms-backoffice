import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {
    DisabilityWithdrawalPage
} from "@app/withdrawal/disability-withdrawals/pages/workflow/disability-withdrawal.page";
import {
    completeDisabilityWithdrawalTaskAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeDisabilityWithdrawalTaskAction,
    uploadWithdrawalDocumentsAction,
} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.action";
import {selectDisabilityWithdrawal,} from "@app/withdrawal/disability-withdrawals/store/disability-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {Attachment} from "@app/storage/models/attachment.model";
import {noop} from "rxjs";

@UntilDestroy()
@Component({
    selector: 'lcms-disability-withdrawal-draft-page',
    templateUrl: './disability-withdrawal-draft.page.html',
})
export class DisabilityWithdrawalDraftPage extends DisabilityWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.disabilityWithdrawal$ = this.store.pipe(select(selectDisabilityWithdrawal));
        this.disabilityWithdrawal$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.disabilityWithdrawal);
            this.disabilityWithdrawal = withdrawal;
            if (this.disabilityWithdrawal && this.disabilityWithdrawal.referenceNo) {
                this.store.dispatch(findWithdrawalDocumentsAction(this.disabilityWithdrawal));
                this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.disabilityWithdrawal));
                this.store.dispatch(findWithdrawalTransactionsAction(this.disabilityWithdrawal));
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
        this.store.dispatch(pickupWithdrawalDocumentAction(this.disabilityWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }

    upload(attachment: Attachment) {
        this.store.dispatch(uploadWithdrawalDocumentsAction({
            attachment: attachment,
            withdrawal: this.disabilityWithdrawal
        }));
    }

}
