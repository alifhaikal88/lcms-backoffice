import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {
    ContributionVerificationPage
} from "@app/deposit/contribution-verifications/pages/workflow/contribution-verification.page";
import {
    completeContributionVerificationTaskAction,
    findContributionVerificationTransactionsAction,
    removeContributionVerificationTaskAction
} from "@app/deposit/contribution-verifications/store/contribution-verification.action";
import {
    selectContributionVerification,
    selectContributionVerificationTransactions
} from "@app/deposit/contribution-verifications/store/contribution-verification.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-verification-draft-page',
    templateUrl: './contribution-verification-draft.page.html',
})
export class ContributionVerificationDraftPage extends ContributionVerificationPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.contributionVerification$ = this.store.pipe(select(selectContributionVerification));
        this.contributionVerificationTransactions$ = this.store.pipe(select(selectContributionVerificationTransactions));

        this.contributionVerification$.pipe(untilDestroyed(this)).subscribe(verification => {
            console.log(this.contributionVerification);
            this.contributionVerification = verification;
            if (this.contributionVerification && this.contributionVerification.referenceNo) {
                this.store.dispatch(findContributionVerificationTransactionsAction(this.contributionVerification));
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
            {
                id: 'link',
                label: 'Link',
                command: (e) => this.link()
            },
            {
                id: 'unlink',
                label: 'Unlink',
                command: (e) => this.unlink()
            },
            {
                id: 'recalculate',
                label: 'Recalculate',
                command: (e) => this.recalculate()
            },
            {
                id: 'post',
                label: 'Post',
                command: (e) => this.post()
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
                this.store.dispatch(completeContributionVerificationTaskAction({taskId: this.contributionVerificationTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeContributionVerificationTaskAction({taskId: this.contributionVerificationTask.taskId, body: val}));
            }
        });
    }

}
