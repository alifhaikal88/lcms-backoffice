import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {UserApplication, UserApplicationTaskSummary} from '@app/shared/models/user-application.model';
import {IdentityService} from '@app/services/identity.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {TaskQuerier} from '@app/shared/models/task-querier.model';
import {updateUserApplicationAction,} from '@app/identity/user-applications/store/user-application.action';

@UntilDestroy()
@Component({
    selector: 'lcms-user-application-page',
    template: ''
})
export class UserApplicationPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() userApplicationTask!: UserApplicationTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    userApplication$: Observable<UserApplication>;
    userApplication: UserApplication | null;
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
        this.userApplication = null;
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(withdrawal: UserApplication) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateUserApplicationAction(withdrawal));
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
        this.router.navigate(['identity/user-applications/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

