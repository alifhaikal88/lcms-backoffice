import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {VoluntaryWithdrawalPage} from "@app/withdrawal/voluntary-withdrawals/pages/workflow/voluntary-withdrawal.page";
import {
    completeVoluntaryWithdrawalTaskAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeVoluntaryWithdrawalTaskAction,
    uploadWithdrawalDocumentsAction
} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.action";
import {selectVoluntaryWithdrawal,} from "@app/withdrawal/voluntary-withdrawals/store/voluntary-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {Attachment} from "@app/storage/models/attachment.model";
import {noop} from "rxjs";
@UntilDestroy()
@Component({
    selector: 'lcms-voluntary-withdrawal-draft-page',
    templateUrl: './voluntary-withdrawal-draft.page.html',
})
export class VoluntaryWithdrawalDraftPage extends VoluntaryWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.voluntaryWithdrawal$ = this.store.pipe(select(selectVoluntaryWithdrawal));
        this.voluntaryWithdrawal$.pipe(untilDestroyed(this)).subscribe(withdrawal => {
            console.log(this.voluntaryWithdrawal);
            this.voluntaryWithdrawal = withdrawal;
            if (this.voluntaryWithdrawal && this.voluntaryWithdrawal.referenceNo) {
                this.store.dispatch(findWithdrawalDocumentsAction(this.voluntaryWithdrawal));
                this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.voluntaryWithdrawal));
                this.store.dispatch(findWithdrawalTransactionsAction(this.voluntaryWithdrawal));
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
        this.store.dispatch(pickupWithdrawalDocumentAction(this.voluntaryWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }

    upload(attachment: Attachment) {
        this.store.dispatch(uploadWithdrawalDocumentsAction({
            attachment: attachment,
            withdrawal: this.voluntaryWithdrawal
        }));
    }

}

