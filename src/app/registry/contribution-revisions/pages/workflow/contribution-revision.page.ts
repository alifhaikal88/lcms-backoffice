import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {ContributionRevision, ContributionRevisionTaskSummary} from '@app/shared/models/contribution-revision.model';
import {RegistryService} from '@app/services/registry.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    updateContributionRevisionAction,
} from '@app/registry/contribution-revisions/store/contribution-revision.action';
import {FlowState} from "@app/shared/models/flow-state.enum";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-revision-page',
    template: ''
})
export class ContributionRevisionPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() contributionRevisionTask!: ContributionRevisionTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    contributionRevision$!: Observable<ContributionRevision>;
    contributionRevision: ContributionRevision | null;

    displayEditorDialog = false;
    displayEntryEditorDialog = false;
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
        this.mainForm = this.fb.group({
            id: [null],
            referenceNo: [null],
            sourceNo: [null],
            description: [null],
            remarks: [null],
            requestedDate: [null],
        });
        this.contributionRevision = null;
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(revision: ContributionRevision) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributionRevisionAction(revision));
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
        this.router.navigate(['registry/contribution-revisions/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

