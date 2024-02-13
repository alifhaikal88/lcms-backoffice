import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ContributionRevisionPage} from '@app/registry/contribution-revisions/pages/workflow/contribution-revision.page';
import {
    completeContributionRevisionTaskAction,
    removeContributionRevisionTaskAction
} from '@app/registry/contribution-revisions/store/contribution-revision.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectContributionRevision,
} from '@app/registry/contribution-revisions/store/contribution-revision.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {findContributorJournalEntriesAction} from "@app/registry/contributor-journals/store/contributor-journal.action";
import {
    findContributorRevisionItemsAction
} from "@app/registry/contributor-revisions/store/contributor-revision.action";
import {selectContributorJournalEntries} from "@app/registry/contributor-journals/store/contributor-journal.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-revision-draft-page',
    templateUrl: './contribution-revision-draft.page.html',
})
export class ContributionRevisionDraftPage extends ContributionRevisionPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.contributionRevision$ = this.store.pipe(select(selectContributionRevision));

        this.contributionRevision$.pipe(untilDestroyed(this)).subscribe(revision => {
            console.log(this.contributionRevision);
            this.contributionRevision = revision;
            if (this.contributionRevision && this.contributionRevision.referenceNo) {
                this.store.dispatch(findContributorRevisionItemsAction(this.contributionRevision));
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
                this.store.dispatch(removeContributionRevisionTaskAction({taskId: this.contributionRevisionTask.taskId, body: val}));
            }
        });
    }

}
