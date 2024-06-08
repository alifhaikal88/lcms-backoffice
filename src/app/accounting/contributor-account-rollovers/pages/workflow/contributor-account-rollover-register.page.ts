import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ContributorAccountRolloverPage} from '@app/accounting/contributor-account-rollovers/pages/workflow/contributor-account-rollover.page';
import {
    completeContributorAccountRolloverTaskAction,
    findContributorAccountRolloverTransactionsAction,
    removeContributorAccountRolloverTaskAction
} from '@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectContributorAccountRollover,
    selectContributorAccountRolloverTransactions,
} from '@app/accounting/contributor-account-rollovers/store/contributor-account-rollover.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-rollover-register-page',
    templateUrl: './contributor-account-rollover-register.page.html',
})
export class ContributorAccountRolloverRegisterPage extends ContributorAccountRolloverPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.contributorAccountRollover$ = this.store.pipe(select(selectContributorAccountRollover));
        this.contributorAccountRolloverTransactions$ = this.store.pipe(select(selectContributorAccountRolloverTransactions));

        this.contributorAccountRollover$.pipe(untilDestroyed(this)).subscribe(rollover => {
            console.log(this.contributorAccountRollover);
            this.contributorAccountRollover = rollover;
            if (this.contributorAccountRollover && this.contributorAccountRollover.referenceNo) {
                this.store.dispatch(findContributorAccountRolloverTransactionsAction(this.contributorAccountRollover));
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
                this.store.dispatch(completeContributorAccountRolloverTaskAction({taskId: this.contributorAccountRolloverTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeContributorAccountRolloverTaskAction({taskId: this.contributorAccountRolloverTask.taskId, body: val}));
            }
        });
    }

}
