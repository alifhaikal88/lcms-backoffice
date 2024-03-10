import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ReferralPage} from '@app/payment/referrals/pages/workflow/referral.page';
import {
    completeReferralTaskAction, findReferralRecipientsAction, findReferralRecipientTransactionsSuccessAction,
    removeReferralTaskAction
} from '@app/payment/referrals/store/referral.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectReferral,selectReferralRecipients,
    selectReferralTransactions,
} from '@app/payment/referrals/store/referral.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-referral-check-page',
    templateUrl: './referral-check.page.html',
})
export class ReferralCheckPage extends ReferralPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.referral$ = this.store.pipe(select(selectReferral));
        this.referralRecipients$ = this.store.pipe(select(selectReferralRecipients));
        this.referralTransactions$ = this.store.pipe(select(selectReferralTransactions));

        this.referral$.pipe(untilDestroyed(this)).subscribe(journal => {
            console.log(this.referral);
            this.referral = journal;
            if (this.referral && this.referral.referenceNo) {
                this.store.dispatch(findReferralRecipientsAction(this.referral));
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });

        this.states = [
            {status: 'DRAFT', current: false},
            {status: 'REGISTER', current: false},
            {status: 'APPROVE', current: true}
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
                this.store.dispatch(completeReferralTaskAction({taskId: this.referralTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeReferralTaskAction({taskId: this.referralTask.taskId, body: val}));
            }
        });
    }

}
