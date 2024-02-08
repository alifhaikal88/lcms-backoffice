import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ContributorRevisionPage} from '@app/registry/contributor-revisions/pages/workflow/contributor-revision.page';
import {
    completeContributorRevisionTaskAction,
    removeContributorRevisionTaskAction
} from '@app/registry/contributor-revisions/store/contributor-revision.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectContributorRevision,
} from '@app/registry/contributor-revisions/store/contributor-revision.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-revision-draft-page',
    templateUrl: './contributor-revision-draft.page.html',
})
export class ContributorRevisionDraftPage extends ContributorRevisionPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.contributorRevision$ = this.store.pipe(select(selectContributorRevision));

        this.contributorRevision$.pipe(untilDestroyed(this)).subscribe(revision => {
            console.log(this.contributorRevision);
            this.contributorRevision = revision;
            if (this.contributorRevision && this.contributorRevision.referenceNo) {
                // this.ContributorRevision.startDate = toDate(this.ContributorRevision.startDate);
                // this.ContributorRevision.endDate = toDate(this.ContributorRevision.endDate);
                // this.mainForm.patchValue({
                //     ...this.ContributorRevision
                // });
                // this.mainForm.markAsPristine();
                // this.mainForm.markAsUntouched();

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
                this.store.dispatch(completeContributorRevisionTaskAction({taskId: this.contributorRevisionTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeContributorRevisionTaskAction({taskId: this.contributorRevisionTask.taskId, body: val}));
            }
        });
    }

}
