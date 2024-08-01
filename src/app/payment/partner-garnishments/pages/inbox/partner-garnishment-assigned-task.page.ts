import {Component, OnDestroy, OnInit} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService} from 'primeng/api';
import {Observable} from 'rxjs';
import {take} from 'rxjs/operators';
import {selectPartnerGarnishmentAssignedTaskResult,} from '../../store/partner-garnishment.selector';
import {LIMIT} from '@app/app.constants';
import {PartnerGarnishmentTaskSummaryResult} from '@app/shared/models/partner-garnishment.model';
import {UntilDestroy} from '@ngneat/until-destroy';
import {PaymentModuleState} from '@app/payment/payment.state';
import {PaymentService} from '@app/services/payment.service';
import {
    countPartnerGarnishmentTaskAction,
    findAssignedPartnerGarnishmentsAction
} from '../../store/partner-garnishment.action';

@UntilDestroy()
@Component({
    selector: 'lcms-partner-garnishment-assigned-task-page',
    templateUrl: './partner-garnishment-assigned-task.page.html',
})
export class PartnerGarnishmentAssignedTaskPage implements OnInit, OnDestroy {
    partnerGarnishmentAssignedTaskResult$!: Observable<PartnerGarnishmentTaskSummaryResult>;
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
        this.partnerGarnishmentAssignedTaskResult$ = this.store.pipe(select(selectPartnerGarnishmentAssignedTaskResult));
        this.store.dispatch(findAssignedPartnerGarnishmentsAction({filter: '', limit: 100, page: 1}));
    }

    createTask() {
        this.router.navigate(['payment/partner-garnishments/workflow/new']);
    }

    viewTask(taskId: string) {
        this.router.navigate(['payment/partner-garnishments/workflow/task', taskId]);
    }

    completeTask(taskId: string) {
        this.paymentService.completePartnerGarnishmentTask(taskId)
            .pipe(take(1))
            .subscribe(() => {
                this.store.dispatch(countPartnerGarnishmentTaskAction());
            });
    }

    loadTasks() {
        this.store.dispatch(findAssignedPartnerGarnishmentsAction({filter: '', limit: 100, page: 1}));
    }

    resetForm() {
    }

    loadAssignedTasks($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findAssignedPartnerGarnishmentsAction({filter: '', limit: 100, page:page}));
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    ngOnDestroy() {
    }
}

