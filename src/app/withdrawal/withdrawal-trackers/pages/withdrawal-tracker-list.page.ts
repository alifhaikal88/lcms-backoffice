import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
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
    }

    search() {
        this.store.dispatch(findPagedWithdrawalTrackersAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedWithdrawalTrackersAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadWithdrawalTrackers($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedWithdrawalTrackersAction({
            filter: this.searchForm.controls['filter'].value,
            limit:100, page: computedPage,
        }));
    }

    view(withdrawalTracker: WithdrawalTracker) {
        this.router.navigate(['/withdrawal/withdrawal-trackers', withdrawalTracker.uuid]);
    }
}
