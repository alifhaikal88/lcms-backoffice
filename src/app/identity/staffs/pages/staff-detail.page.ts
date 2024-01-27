import {Component, OnDestroy, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {BreadcrumbService} from '@app/services/breadcrumb.service';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {ActivatedRoute, Router} from '@angular/router';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {ConfirmationService} from 'primeng/api';

import {filter} from 'rxjs/operators';
import {Staff} from '@app/shared/models/staff.model';
import {selectStaff, selectStaffDetail} from '@app/identity/staffs/state/staff.selector';
import {
    activateStaffAction, deactivateStaffAction,
    findStaffDetailByUsernameAction,
    removeStaffAction, resetPasswordStaffAction,
    updateStaffAction
} from '@app/identity/staffs/state/staff.action';
import {initStaffDetail, StaffDetail} from "@app/shared/models/staff-detail.model";
import {PasswordResetter} from "@app/shared/models/password-resetter.model";

@UntilDestroy()
@Component({
    selector: 'lcms-staff-detail-page',
    templateUrl: './staff-detail.page.html'
})
export class StaffDetailPage implements OnInit, OnDestroy {
    staffDetail$: Observable<StaffDetail>;
    staff$: Observable<Staff>;
    staff: Staff;
    staffDetail: StaffDetail;
    displayResetter: boolean;
    mainForm: FormGroup;
    breadcrumbs = [
        {label: 'Home'},
        {label: 'Administration', routerLink: ['/administration']},
        {
            label: 'Staffs',
            routerLink: ['/administration/staffs']
        }
    ];

    constructor(
        private fb: FormBuilder,
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private breadcrumbService: BreadcrumbService,
        private confirmationService: ConfirmationService) {
        this.breadcrumbService.setItems(this.breadcrumbs);
        this.staffDetail$ = this.store.pipe(select(selectStaffDetail));
        this.staff$ = this.store.pipe(select(selectStaff));

        this.mainForm = this.fb.group({
            name: [null, Validators.required],
            realName: [null, Validators.required],
            email: [null, Validators.required],
            identityNo: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.route.params.pipe(
            untilDestroyed(this))
            .subscribe((params) => {
                const username = params['username'];
                this.store.dispatch(findStaffDetailByUsernameAction({name: username}));
            });


        this.store.pipe(
            untilDestroyed(this),
            select(selectStaff),
            filter(staff => staff.name != null))
            .subscribe(staff => {
                this.staff = staff;
            });

        this.store.pipe(
            untilDestroyed(this),
            select(selectStaffDetail),
            filter(staffDetail => staffDetail.name != null))
            .subscribe(staffDetail => {
                this.staffDetail = staffDetail;
                this.mainForm.patchValue(this.staffDetail);
            });
    }

    cancel() {
        this.confirmationService.confirm({
            message: 'Are you sure you want to leave this page?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.router.navigate(['/administration/staffs']);
            }
        });
    }

    update() {
        const form: StaffDetail = {
            ...initStaffDetail,
            ...this.mainForm.value
        };

        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Staff',
            accept: () => {
                this.store.dispatch(updateStaffAction(form));
            }
        });
    }

    activate() {
        const form: StaffDetail = {
            ...initStaffDetail,
            ...this.mainForm.value
        };

        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Staff',
            accept: () => {
                this.store.dispatch(activateStaffAction(form));
            }
        });
    }

    deactivate() {
        const form: StaffDetail = {
            ...initStaffDetail,
            ...this.mainForm.value
        };

        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Staff',
            accept: () => {
                this.store.dispatch(deactivateStaffAction(form));
            }
        });
    }


    delete() {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Staff',
            accept: () => {
                this.store.dispatch(removeStaffAction(this.staff));
            }
        });
    }

    showResetter() {
        this.displayResetter = true;
    }

    hideResetter() {
        this.displayResetter = false;
    }

    resetPassword() {
        this.showResetter();
    }

    onReset(resetter: PasswordResetter) {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Staff',
            accept: () => {
                this.store.dispatch(resetPasswordStaffAction({staff: this.staffDetail, resetter: resetter}));
            }
        });
    }


    ngOnDestroy(): void {
    }
}
