import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {ContributorRevision, ContributorRevisionTaskSummary} from '@app/shared/models/contributor-revision.model';
import {RegistryService} from '@app/services/registry.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    completeContributorRevisionTaskAction,
    releaseContributorRevisionTaskAction,
    removeContributorRevisionTaskAction,
    updateContributorRevisionAction,
} from '@app/registry/contributor-revisions/store/contributor-revision.action';
import {FlowState} from "@app/shared/models/flow-state.enum";
import {ContributorRevisionTransaction} from "@app/shared/models/contributor-revision-transaction.model";
import {TaskRemover} from "@app/shared/models/task-remover.model";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-revision-page',
    template: ''
})
export class ContributorRevisionPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() contributorRevisionTask!: ContributorRevisionTaskSummary;
    mainForm: FormGroup;
    totalDebit = 0;
    totalCredit = 0;
    contributorRevision$!: Observable<ContributorRevision>;
    contributorRevision: ContributorRevision | null;
    contributorRevisionTransactions$!: Observable<ContributorRevisionTransaction[]>;
    displayEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states: FlowState[] = [FlowState.DRAFTED, FlowState.REGISTERED, FlowState.VERIFIED];

    constructor(public confirmationService: ConfirmationService,
                public registryService: RegistryService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.contributorRevision = null;
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(revision: ContributorRevision) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributorRevisionAction(revision));
            }
        });
    }


    showAboutDialog() {
        this.displayAboutDialog = true;
    }

    hideAboutDialog() {
        this.displayAboutDialog = false;
    }

    showRemoveDialog() {
        this.displayRemoveDialog = true;
    }

    hideRemoveDialog() {
        this.displayRemoveDialog = false;
    }

    showQueryDialog() {
        this.displayQueryDialog = true;
    }

    hideQueryDialog() {
        this.displayQueryDialog = false;
    }

    goBack() {
        this.location.back();
    }

    back() {
        this.router.navigate(['registry/contributor-revisions/inbox/assigned']);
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

    releaseTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(releaseContributorRevisionTaskAction({taskId: this.contributorRevisionTask.taskId}));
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

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

