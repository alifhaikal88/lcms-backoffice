import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {
    findPagedDashboardPagesAction,
    removeDashboardPageAction,
    saveDashboardPageAction,
    updateDashboardPageAction
} from '@app/dashboard/dashboard-pages/store/dashboard-page.action';
import {selectDashboardPageResult} from '@app/dashboard/dashboard-pages/store/dashboard-page.selector';
import {DashboardPage, DashboardPageResult} from '@app/shared/models/dashboard-page.model';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-state-list-page',
    templateUrl: './dashboard-page-list.page.html'
})
export class DashboardPageListPage implements OnInit {
    dashboardPages$: Observable<DashboardPageResult>;
    selected!: DashboardPage;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.dashboardPages$ = this.store.pipe(select(selectDashboardPageResult));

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

    search() {
        this.store.dispatch(findPagedDashboardPagesAction({filter: this.searchForm.controls['filter'].value, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedDashboardPagesAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadDashboardPages($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedDashboardPagesAction({
            filter: '',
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
        //this.selected = null;
        this.show();
    }

    update(dashboardPage: DashboardPage) {
        this.selected = dashboardPage;
        this.show();
    }

    onSave(dashboardPage: DashboardPage): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Dashboard Page',
            accept: () => {
                this.store.dispatch(saveDashboardPageAction(dashboardPage));
            }
        });
    }

    onUpdate(dashboardPage: DashboardPage): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Dashboard Page',
            accept: () => {
                this.store.dispatch(updateDashboardPageAction(dashboardPage));
            }
        });
    }

    onDelete(dashboardPage: DashboardPage): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Dashboard Page',
            accept: () => {
                this.store.dispatch(removeDashboardPageAction(dashboardPage));
            }
        });
    }

    view(dashboardPage: DashboardPage) {
        this.router.navigate(['/data-management/dashboard-pages', dashboardPage.code]);
    }
}
