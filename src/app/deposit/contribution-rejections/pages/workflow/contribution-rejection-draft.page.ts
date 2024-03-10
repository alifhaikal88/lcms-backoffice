import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {
    ContributionRejectionPage
} from "@app/deposit/contribution-rejections/pages/workflow/contribution-rejection.page";
import {
    completeContributionRejectionTaskAction,
    findContributionRejectionItemsAction,
    findContributionRejectionTransactionsAction,
    removeContributionRejectionTaskAction
} from "@app/deposit/contribution-rejections/store/contribution-rejection.action";
import {
    selectContributionRejection,
    selectContributionRejectionItems,
    selectContributionRejectionTransactions
} from "@app/deposit/contribution-rejections/store/contribution-rejection.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-rejection-draft-page',
    templateUrl: './contribution-rejection-draft.page.html',
})
export class ContributionRejectionDraftPage extends ContributionRejectionPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.contributionRejection$ = this.store.pipe(select(selectContributionRejection));
        this.contributionRejectionItems$ = this.store.pipe(select(selectContributionRejectionItems));
        this.contributionRejectionTransactions$ = this.store.pipe(select(selectContributionRejectionTransactions));

        this.contributionRejection$.pipe(untilDestroyed(this)).subscribe(rejection => {
            console.log(this.contributionRejection);
            this.contributionRejection = rejection;
            if (this.contributionRejection && this.contributionRejection.referenceNo) {
                this.store.dispatch(findContributionRejectionItemsAction(this.contributionRejection));
                this.store.dispatch(findContributionRejectionTransactionsAction(this.contributionRejection));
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
                this.store.dispatch(completeContributionRejectionTaskAction({taskId: this.contributionRejectionTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeContributionRejectionTaskAction({taskId: this.contributionRejectionTask.taskId, body: val}));
            }
        });
    }

}
