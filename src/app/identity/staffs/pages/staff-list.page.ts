import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {BreadcrumbService} from '@app/services/breadcrumb.service';
import {Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Staff, StaffResult} from '@app/shared/models/staff.model';
import {LIMIT} from '@app/app.constants';
import {FormBuilder, FormGroup} from '@angular/forms';
import {
    findPagedStaffAction,
    removeStaffAction,
    registerStaffAction,
    updateStaffAction
} from '@app/identity/staffs/state/staff.action';
import {selectStaffResult} from '@app/identity/staffs/state/staff.selector';
import {StaffRegisterer} from "@app/shared/models/staff-registerer.model";

@Component({
    selector: 'lcms-staff-list-page',
    templateUrl: './staff-list.page.html'
})
export class StaffListPage implements OnInit {
    staffs$: Observable<StaffResult>;
    selected: Staff | null;
    display: boolean = false;
    searchForm: FormGroup;
    breadcrumbs = [
        {label: 'Home'},
        {label: 'Administration', routerLink: ['/administration']},
        {
            label: 'Staffs',
            routerLink: ['/administration/staffs']
        }
    ];

    constructor(
        private store: Store<any>,
        private router: Router,
        private confirmationService: ConfirmationService,
        private fb: FormBuilder,
        private breadcrumbService: BreadcrumbService) {
        this.breadcrumbService.setItems(this.breadcrumbs);
        this.staffs$ = this.store.pipe(select(selectStaffResult));
    }

    ngOnInit(): void {
        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    search() {
        this.store.dispatch(findPagedStaffAction({filter: this.searchForm.controls['filter'].value, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedStaffAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    show() {
        this.display = true;
    }

    hide() {
        this.display = false;
    }

    add() {
        this.selected = null;
        this.show();
    }

    update(staff: Staff) {
        console.log('selected: {}', staff);
        this.selected = staff;
        this.show();
    }

    view(staff: Staff) {
        this.router.navigate(['/administration/staffs', staff.user.name]);
    }

    loadStaffs($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedStaffAction({filter: '', page: computedPage}));
    }

    onSave(staff: StaffRegisterer) {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Staff',
            accept: () => {
                this.store.dispatch(registerStaffAction(staff));
                this.hide();
            }
        });
    }

    onUpdate(staff: StaffRegisterer) {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Staff',
            accept: () => {
                this.store.dispatch(updateStaffAction(staff));
                this.hide();
            }
        });
    }

    onDelete(staff: Staff) {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Staff',
            accept: () => {
                this.store.dispatch(removeStaffAction(staff));
                this.hide();
            }
        });
    }
}
