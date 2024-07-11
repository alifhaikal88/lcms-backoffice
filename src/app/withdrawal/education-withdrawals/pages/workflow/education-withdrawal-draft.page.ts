import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {EducationWithdrawalPage} from "@app/withdrawal/education-withdrawals/pages/workflow/education-withdrawal.page";
import {
    completeEducationWithdrawalTaskAction,
    findWithdrawalDocumentChecklistsAction,
    findWithdrawalDocumentsAction,
    findWithdrawalTransactionsAction,
    pickupWithdrawalDocumentAction,
    removeEducationWithdrawalTaskAction,
    uploadWithdrawalDocumentsAction
} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.action";
import {selectEducationWithdrawal,} from "@app/withdrawal/education-withdrawals/store/education-withdrawal.selector";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {rankCodeReducer} from "@app/registry/rank-codes/store/rank-code.reducer";
import {filter} from "rxjs/operators";
import {Attachment} from "@app/storage/models/attachment.model";

@UntilDestroy()
@Component({
    selector: 'lcms-education-withdrawal-draft-page',
    templateUrl: './education-withdrawal-draft.page.html',
})
export class EducationWithdrawalDraftPage extends EducationWithdrawalPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.educationWithdrawal$ = this.store.pipe(select(selectEducationWithdrawal));
        this.educationWithdrawal$.pipe(untilDestroyed(this),
            filter(withdrawal => withdrawal.id != null))
            .subscribe(withdrawal => {
                console.log(this.educationWithdrawal);
                this.educationWithdrawal = withdrawal;
                if (this.educationWithdrawal && this.educationWithdrawal.referenceNo) {
                    this.store.dispatch(findWithdrawalDocumentsAction(this.educationWithdrawal));
                    this.store.dispatch(findWithdrawalDocumentChecklistsAction(this.educationWithdrawal));
                    this.store.dispatch(findWithdrawalTransactionsAction(this.educationWithdrawal));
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
                command: (e) => this.downloadOrder()
            },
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

    downloadOrder() {
    }

    completeTask() {
        console.log(this.educationWithdrawalTask);
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeEducationWithdrawalTaskAction({taskId: this.educationWithdrawalTask.taskId}));
            }
        });
    }

    rejectTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeEducationWithdrawalTaskAction({
                    taskId: this.educationWithdrawalTask.taskId,
                    body: val
                }));
            }
        });
    }

    doPickup(): void {
        this.store.dispatch(pickupWithdrawalDocumentAction(this.educationWithdrawal));
    }

    viewDocument(document: WithdrawalDocument): void {
    }

    upload(attachment: Attachment) {
        this.store.dispatch(uploadWithdrawalDocumentsAction({
            attachment: attachment,
            withdrawal: this.educationWithdrawal
        }));
    }
}
