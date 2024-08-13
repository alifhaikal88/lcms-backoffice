import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ContributionRevisionPage} from '@app/registry/contribution-revisions/pages/workflow/contribution-revision.page';
import {
    completeContributionRevisionTaskAction,
    removeContributionRevisionTaskAction
} from '@app/registry/contribution-revisions/store/contribution-revision.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {selectContributionRevision,} from '@app/registry/contribution-revisions/store/contribution-revision.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Observable} from "rxjs";
import {
    selectContributionInstructions,
    selectContributorAccount
} from "@app/registry/contributor-accounts/store/contributor-account.selector";
import {ContributionInstruction} from "@app/shared/models/contribution-instruction.model";


@UntilDestroy()
@Component({
    selector: 'lcms-contribution-revision-register-page',
    templateUrl: './contribution-revision-register.page.html',
})
export class ContributionRevisionRegisterPage extends ContributionRevisionPage implements OnInit, AfterViewInit {
    contributorAccount$: Observable<ContributorAccount>;
    contributorAccount!: ContributorAccount;

    override ngOnInit() {
        this.store.pipe(
            select(selectContributionRevision),
            untilDestroyed(this)
        ).subscribe(revision => {
            this.contributionRevision = revision;
            this.contributorAccount$ = this.store.pipe(select(selectContributorAccount));


            if (this.contributionRevision && this.contributionRevision.referenceNo) {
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
                this.store.dispatch(completeContributionRevisionTaskAction({taskId: this.contributionRevisionTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeContributionRevisionTaskAction({
                    taskId: this.contributionRevisionTask.taskId,
                    body: val
                }));
            }
        });
    }

}
