import {AfterViewInit, Component, OnInit} from '@angular/core';
import {PartnerGarnishmentPage} from '@app/payment/partner-garnishments/pages/workflow/partner-garnishment.page';
import {
    completePartnerGarnishmentTaskAction, findPartnerGarnishmentTransactionsAction,
    removePartnerGarnishmentTaskAction
} from '@app/payment/partner-garnishments/store/partner-garnishment.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectPartnerGarnishment,
    selectPartnerGarnishmentTransactions,
} from '@app/payment/partner-garnishments/store/partner-garnishment.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-partner-garnishment-draft-page',
    templateUrl: './partner-garnishment-draft.page.html',
})
export class PartnerGarnishmentDraftPage extends PartnerGarnishmentPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.partnerGarnishment$ = this.store.pipe(select(selectPartnerGarnishment));
        this.partnerGarnishmentTransactions$ = this.store.pipe(select(selectPartnerGarnishmentTransactions));

        this.partnerGarnishment$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.partnerGarnishment);
            this.partnerGarnishment = journal;
            if (this.partnerGarnishment && this.partnerGarnishment.referenceNo) {
                this.store.dispatch(findPartnerGarnishmentTransactionsAction(this.partnerGarnishment));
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

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completePartnerGarnishmentTaskAction({taskId: this.partnerGarnishmentTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removePartnerGarnishmentTaskAction({
                    taskId: this.partnerGarnishmentTask.taskId,
                    body: val
                }));
            }
        });
    }

}
