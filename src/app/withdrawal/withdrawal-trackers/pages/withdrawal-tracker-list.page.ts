import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {WithdrawalTracker, WithdrawalTrackerResult} from "@app/shared/models/withdrawal-tracker.model";
import {selectWithdrawalTrackerResult} from "@app/withdrawal/withdrawal-trackers/store/withdrawal-tracker.selector";
import {findPagedWithdrawalTrackersAction} from "@app/withdrawal/withdrawal-trackers/store/withdrawal-tracker.action";

@Component({
    selector: 'lcms-withdrawal-tracker-list-page',
    templateUrl: './withdrawal-tracker-list.page.html'
})
export class WithdrawalTrackerListPage implements OnInit {
    withdrawalTrackers$: Observable<WithdrawalTrackerResult>;
    selected: WithdrawalTracker | null = null;
    searchForm: FormGroup;
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.withdrawalTrackers$ = this.store.pipe(select(selectWithdrawalTrackerResult));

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
        this.store.dispatch(findPagedWithdrawalTrackersAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedWithdrawalTrackersAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadWithdrawalTrackers($event: any) {
        this.limit = +$event.rows || 10;
        const offset = +$event.first || 0;
        const computedPage = (offset / this.limit) + 1;
        this.store.dispatch(findPagedWithdrawalTrackersAction({
            filter: this.searchForm.controls['filter'].value,
            limit: this.limit,
            page: computedPage,
        }));
    }

    view(withdrawalTracker: WithdrawalTracker) {
        this.router.navigate(['/withdrawal/withdrawal-trackers', withdrawalTracker.uuid]);
    }
}
