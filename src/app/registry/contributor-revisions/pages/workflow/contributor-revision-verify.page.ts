import {AfterViewInit, Component, OnInit} from '@angular/core';
import {ContributorRevisionPage} from '@app/registry/contributor-revisions/pages/workflow/contributor-revision.page';
import {
    completeContributorRevisionTaskAction, findContributorRevisionTransactionsAction,
    removeContributorRevisionTaskAction
} from '@app/registry/contributor-revisions/store/contributor-revision.action';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {
    selectContributorRevision,
    selectContributorRevisionTransactions,
} from '@app/registry/contributor-revisions/store/contributor-revision.selector';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from "rxjs";
import {
    selectContributor,
} from "@app/registry/contributors/store/contributor.selector";
import {
    findContributionsAction,
    findContributorBeneficiariesAction,
} from '@app/registry/contributors/store/contributor.action';
import {filter} from "rxjs/operators";
import {Contributor} from "@app/shared/models/contributor.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";


@UntilDestroy()
@Component({
    selector: 'lcms-contributor-revision-verify-page',
    templateUrl: './contributor-revision-verify.page.html',
})
export class ContributorRevisionVerifyPage extends ContributorRevisionPage implements OnInit, AfterViewInit {
    contributorAccount!: ContributorAccount;
    contributor$: Observable<Contributor>;
    contributor!: Contributor;

    override ngOnInit() {
        this.contributor$ = this.store.pipe(select(selectContributor));
        this.contributorRevision$ = this.store.pipe(select(selectContributorRevision));
        this.contributorRevisionTransactions$ = this.store.pipe(select(selectContributorRevisionTransactions));
        this.contributorRevision$.pipe(untilDestroyed(this)).subscribe(revision => {
            this.contributorRevision = revision;
            this.store.dispatch(findContributorRevisionTransactionsAction(revision));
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
                this.initializeActionMenu();
                this.setupActionMenu();
            });

        this.contributorRevisionTransactions$.pipe(untilDestroyed(this)).subscribe(txs => {
            this.totalDebit = txs.reduce((sum, current) => sum + (current.debit || 0), 0);
            this.totalCredit = txs.reduce((sum, current) => sum + (current.credit || 0), 0);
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
                this.store.dispatch(removeContributorRevisionTaskAction({
                    taskId: this.contributorRevisionTask.taskId,
                    body: val
                }));
            }
        });
    }
}
