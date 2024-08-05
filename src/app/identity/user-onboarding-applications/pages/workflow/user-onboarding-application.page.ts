import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {
    UserOnboardingApplication,
    UserOnboardingApplicationTaskSummary
} from '@app/shared/models/user-onboarding-application.model';
import {IdentityService} from '@app/services/identity.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    updateUserOnboardingApplicationAction,
} from '@app/identity/user-onboarding-applications/store/user-onboarding-application.action';

@UntilDestroy()
@Component({
    selector: 'lcms-user-onboarding-application-page',
    template: ''
})
export class UserOnboardingApplicationPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() userOnboardingApplicationTask!: UserOnboardingApplicationTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    userOnboardingApplication$: Observable<UserOnboardingApplication>;
    userOnboardingApplication: UserOnboardingApplication | null;
    displayEditorDialog = false;
    displayEntryEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];

    constructor(public confirmationService: ConfirmationService,
                public identityService: IdentityService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.mainForm = this.fb.group({
            sourceNo: [null],
            description: [null],
            remarks: [null],
            requestedDate: [null],
        });
        this.userOnboardingApplication = null;
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(withdrawal: UserOnboardingApplication) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateUserOnboardingApplicationAction(withdrawal));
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
        this.router.navigate(['identity/user-onboarding-applications/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

