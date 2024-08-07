import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {BusinessMonth, BusinessMonthResult} from '@app/shared/models/business-month.model';
import {
    findPagedBusinessMonthsAction,
    removeBusinessMonthAction,
    updateBusinessMonthAction
} from '@app/common/business-months/store/business-month.action';
import {selectBusinessMonthResult} from '@app/common/business-months/store/business-month.selector';
import {LIMIT} from "@app/app.constants";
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
        this.search();
        console.log(this.searchForm.value);  // Initial log to see what the form starts with

        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            console.log(this.searchForm.value);  // Logs form values on every change after debouncing
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    loadBusinessMonths($event: any) {
        const limit = $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedBusinessMonthsAction({
            filter: this.searchForm.controls['filter'].value,
            limit: limit,
            page: computedPage,
        }));
    }

    search() {
        this.store.dispatch(findPagedBusinessMonthsAction({
            filter: this.searchForm.controls['filter'].value,
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedBusinessMonthsAction({
            filter: '',
            limit: 100,
            page: 1
        }));
        this.searchForm.controls['filter'].setValue('');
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

    protected readonly LIMIT = LIMIT;
}
