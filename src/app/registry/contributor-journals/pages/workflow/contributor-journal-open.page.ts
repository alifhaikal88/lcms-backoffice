import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ContributorJournalPage} from '@app/registry/contributor-journals/pages/workflow/contributor-journal.page';
import {
    completeAndPrintContributorJournalTaskAction,
    completeContributorJournalTaskAction, findContributorJournalDocumentsAction,
    findContributorJournalMaterialsAction, findContributorJournalPhotosAction, findContributorJournalPlansAction,
    findContributorJournalThreadsAction,
    removeContributorJournalTaskAction,
    updateContributorJournalAction
} from '@app/registry/contributor-journals/store/contributor-journal.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectContributorJournal, selectContributorJournalDocuments,
    selectContributorJournalMaterials, selectContributorJournalPhotos, selectContributorJournalPlans,
    selectContributorJournalThreads
} from '@app/registry/contributor-journals/store/contributor-journal.selector';
import {untilDestroyed} from '@ngneat/until-destroy';
import {environment} from "@app/environments/environment";

@Component({
    selector: 'fm-contributor-journal-open-page',
    templateUrl: './contributor-journal-open.page.html',
})
export class ContributorJournalOpenPage extends ContributorJournalPage implements OnInit, AfterViewInit {

    ngOnInit() {
        console.log('ngOnInit');
        // this.isPageDirty$ = this.store.pipe(select(selectIsPageDirty));
        this.ContributorJournal$ = this.store.pipe(select(selectContributorJournal));
        this.ContributorJournalThreads$ = this.store.pipe(select(selectContributorJournalThreads));
        this.ContributorJournalMaterials$ = this.store.pipe(select(selectContributorJournalMaterials));
        this.ContributorJournalPlans$ = this.store.pipe(select(selectContributorJournalPlans));
        this.ContributorJournalPhotos$ = this.store.pipe(select(selectContributorJournalPhotos));
        this.ContributorJournalDocuments$ = this.store.pipe(select(selectContributorJournalDocuments));

        this.ContributorJournal$.pipe(untilDestroyed(this)).subscribe(ContributorJournal => {
            console.log('selecting work order');
            console.log(this.ContributorJournal);
            this.ContributorJournal = ContributorJournal;
            if (this.ContributorJournal && this.ContributorJournal.referenceNo) {
                // this.ContributorJournal.startDate = toDate(this.ContributorJournal.startDate);
                // this.ContributorJournal.endDate = toDate(this.ContributorJournal.endDate);
                // this.mainForm.patchValue({
                //     ...this.ContributorJournal
                // });
                // this.mainForm.markAsPristine();
                // this.mainForm.markAsUntouched();

                this.store.dispatch(findContributorJournalThreadsAction(this.ContributorJournal));
                this.store.dispatch(findContributorJournalMaterialsAction(this.ContributorJournal));
                this.store.dispatch(findContributorJournalPlansAction(this.ContributorJournal));
                this.store.dispatch(findContributorJournalPhotosAction(this.ContributorJournal));
                this.store.dispatch(findContributorJournalDocumentsAction(this.ContributorJournal));
                this.initializeActionMenu();
                this.initializePrintMenu();

            }
        });
    }

    ngAfterViewInit() {
        this.ContributorJournalPhotos$.pipe(untilDestroyed(this)).subscribe(photos => {
            for (const photo of photos) {
                this.concatPhotos(`${environment.endpoint}/servlet/contributor-journal-photo?id=${photo?.id}`);
            }
            this.galleria.value = [...this.photos];
            this.galleria.cd.detectChanges();
        });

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
                id: 'completeTask',
                label: 'Start WO',
                command: (e) => this.completeTask()
            },
            {
                id: 'removeTask',
                label: 'Remove Task',
                command: (e) => this.removeTask({removeComment: 'Removed'})
            },
            {
                id: 'assignTask',
                label: 'Assign Task',
                command: (e) => this.showAssignerDialog()
            },
            {
                id: 'edit',
                label: 'Edit',
                command: (e) => this.showEditorDialog()
            },
            {
                id: 'postComment',
                label: 'Post Comment',
                command: (e) => this.showThreadPosterDialog()
            }
        ];
    }

    setupActionMenu() {
    }


    onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
        event.stopPropagation();
        event.preventDefault();
        if (contextMenu.model.length !== 0) {
            contextMenu.show(event);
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
                this.store.dispatch(completeContributorJournalTaskAction({taskId: this.ContributorJournalTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeContributorJournalTaskAction({taskId: this.ContributorJournalTask.taskId, body: val}));
            }
        });
    }

}
