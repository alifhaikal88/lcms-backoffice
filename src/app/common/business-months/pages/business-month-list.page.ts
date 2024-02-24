import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {BusinessMonth, BusinessMonthResult} from '@app/shared/models/business-month.model';
import {
    findPagedBusinessMonthsAction,
    removeBusinessMonthAction,
    saveBusinessMonthAction,
    updateBusinessMonthAction
} from '@app/common/business-months/state/business-month.action';
import {selectBusinessMonthResult} from '@app/common/business-months/state/business-month.selector';
import {LIMIT, LIMIT_12} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-business-month-list-page',
    templateUrl: './business-month-list.page.html'
})
export class BusinessMonthListPage implements OnInit {
    businessMonths$: Observable<BusinessMonthResult>;
    selected: BusinessMonth | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.businessMonths$ = this.store.pipe(select(selectBusinessMonthResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
    }

    search() {
        this.store.dispatch(findPagedBusinessMonthsAction({filter: this.searchForm.controls['filter'].value, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedBusinessMonthsAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadBusinessMonths($event: any) {
        const limit = LIMIT_12;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedBusinessMonthsAction({
            filter: this.searchForm.controls['filter'].value,
            page: computedPage,
        }));
    }

    show(): void {
        this.display = true;
    }

    hide(): void {
        this.display = false;
    }

    add() {
        this.selected = null;
        this.show();
    }

    update(businessMonth: BusinessMonth) {
        this.selected = businessMonth;
        this.show();
    }

    onUpdate(businessMonth: BusinessMonth): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Business Month',
            accept: () => {
                this.store.dispatch(updateBusinessMonthAction(businessMonth));
            }
        });
    }

    onDelete(businessMonth: BusinessMonth): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Business Month',
            accept: () => {
                this.store.dispatch(removeBusinessMonthAction(businessMonth));
            }
        });
    }

    view(businessMonth: BusinessMonth) {
        this.router.navigate(['/common/business-month', businessMonth.code]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
