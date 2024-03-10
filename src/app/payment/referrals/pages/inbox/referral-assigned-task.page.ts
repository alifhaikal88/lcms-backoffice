import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {
    selectReferralAssignedCountTask,
    selectReferralAssignedTaskResult,
} from '../../store/referral.selector';
import {LIMIT} from '@app/app.constants';
import {ReferralTaskSummaryResult} from '@app/shared/models/referral.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {PaymentModuleState} from '@app/payment/payment.state';
import {PaymentService} from '@app/services/payment.service';
import {
    countAssignedReferralAction,
    countPooledReferralAction,
    findAssignedReferralsAction
} from '../../store/referral.action';

@UntilDestroy()
@Component({
    selector: 'lcms-referral-assigned-task-page',
    templateUrl: './referral-assigned-task.page.html',
})
export class ReferralAssignedTaskPage implements OnInit, OnDestroy {

    title = 'Contributor Journal Request';
    referralAssignedTaskResult$!: Observable<ReferralTaskSummaryResult>;
    referralAssignedCountTask$!: Observable<number>;
    totalRecords = 0;
    searchForm: FormGroup;
    keyword = '';

    constructor(public fb: FormBuilder,
                public store: Store<PaymentModuleState>,
                public route: ActivatedRoute,
                public router: Router,
                public confirmationService: ConfirmationService,
                public paymentService: PaymentService) {
        this.searchForm = this.fb.group({
            filter: [''],
            department: [null],
        });
    }

    ngOnInit() {
        this.referralAssignedTaskResult$ = this.store.pipe(select(selectReferralAssignedTaskResult));
        this.referralAssignedCountTask$ = this.store.pipe(select(selectReferralAssignedCountTask));
        this.store.dispatch(findAssignedReferralsAction({filter: '', page: 1}));
        // this.store.dispatch(countAssignedReferralAction());
    }

    createTask() {
        this.router.navigate(['payment/referrals/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['payment/referrals/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.paymentService.completeReferralTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countAssignedReferralAction());
                this.store.dispatch(countPooledReferralAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedReferralsAction({filter: '', page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedReferralsAction({filter: '', page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

