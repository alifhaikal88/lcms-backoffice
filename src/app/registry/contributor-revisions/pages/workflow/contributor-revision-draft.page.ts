import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ContributorRevisionPage} from '@app/registry/contributor-revisions/pages/workflow/contributor-revision.page';
import {
    completeContributorRevisionTaskAction,
    removeContributorRevisionTaskAction
} from '@app/registry/contributor-revisions/store/contributor-revision.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select, Store} from '@ngrx/store';
import {selectContributorRevision,} from '@app/registry/contributor-revisions/store/contributor-revision.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from "rxjs";
import {Contribution} from "@app/shared/models/contribution.model";
import {ContributorBeneficiary} from "@app/shared/models/contributor-beneficiary.model";
import {
    selectContributions, selectContributor,
    selectContributorBeneficiaries
} from "@app/registry/contributors/store/contributor.selector";
import {
    findContributionsAction,
    findContributorBeneficiariesAction,
} from '@app/registry/contributors/store/contributor.action';
import {filter} from "rxjs/operators";
import {Contributor} from "@app/shared/models/contributor.model";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-revision-draft-page',
    templateUrl: './contributor-revision-draft.page.html',
})
export class ContributorRevisionDraftPage extends ContributorRevisionPage implements OnInit, AfterViewInit {

    contributor$: Observable<Contributor>;
    contributor!: Contributor;
    contributions$: Observable<Contribution[]>;
    contributorBeneficiaries$: Observable<ContributorBeneficiary[]>;

    override ngOnInit() {
        // Subscribe to the contributor beneficiaries observable
        this.contributorBeneficiaries$ = this.store.pipe(select(selectContributorBeneficiaries));
        this.contributorBeneficiaries$.pipe(untilDestroyed(this)).subscribe(beneficiaries => {
            console.log("Contributor Beneficiaries:", beneficiaries);
            if (beneficiaries) {
                // Further actions if needed
            }
        });

        // Subscribe to the contributions observable
        this.contributions$ = this.store.pipe(select(selectContributions));
        this.contributions$.pipe(untilDestroyed(this)).subscribe(contributions => {
            console.log("Contributions:", contributions);
            if (contributions) {
                // Further actions if needed
            }
        });

        this.contributor$ = this.store.pipe(select(selectContributor));
        this.contributorRevision$ = this.store.pipe(select(selectContributorRevision));
        this.contributorRevision$.pipe(untilDestroyed(this)).subscribe(revision => {
            console.log(this.contributorRevision);
            this.contributorRevision = revision;
            if (this.contributorRevision && this.contributorRevision.referenceNo) {
                this.initializeActionMenu();
                this.initializePrintMenu();

            }
        });

        this.contributor$.pipe(
            untilDestroyed(this),
            filter(contributor => contributor.id != null && contributor.id != 0))
            .subscribe(contributor => {
                console.log(contributor);
                this.contributor = contributor;
                this.store.dispatch(findContributorBeneficiariesAction(contributor));
                this.store.dispatch(findContributionsAction(contributor));

                // menu
                this.initializeActionMenu();
                this.setupActionMenu();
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
