import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {
    UserTransferApplication,
    UserTransferApplicationTaskSummary
} from '@app/shared/models/user-transfer-application.model';
import {IdentityService} from '@app/services/identity.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    updateUserTransferApplicationAction,
} from '@app/identity/user-transfer-applications/store/user-transfer-application.action';

@UntilDestroy()
@Component({
    selector: 'lcms-user-transfer-application-page',
    template: ''
})
export class UserTransferApplicationPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() userTransferApplicationTask!: UserTransferApplicationTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    userTransferApplication$: Observable<UserTransferApplication>;
    userTransferApplication: UserTransferApplication | null;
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
        this.userTransferApplication = null;
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(withdrawal: UserTransferApplication) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateUserTransferApplicationAction(withdrawal));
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
        this.router.navigate(['identity/user-transfer-applications/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

