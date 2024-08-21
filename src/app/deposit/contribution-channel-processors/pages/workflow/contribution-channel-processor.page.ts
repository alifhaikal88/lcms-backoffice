import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {
    ContributionChannelProcessor,
    ContributionChannelProcessorTaskSummary
} from '@app/shared/models/contribution-channel-processor.model';
import {DepositService} from '@app/services/deposit.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    ContributionChannelProcessorTransaction
} from "@app/shared/models/contribution-channel-processor-transaction.model";
import {
    completeContributionChannelProcessorTaskAction,
    processContributionChannelProcessorAction, releaseContributionChannelProcessorTaskAction,
    removeContributionChannelProcessorTaskAction,
    scrubContributionChannelProcessorAction,
    updateContributionChannelProcessorAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {
    selectContributionChannelProcessorTransactions
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {Contribution} from "@app/shared/models/contribution.model";
import {ContributionChannelProcessorSummary} from "@app/shared/models/contribution-channel-processor-summary.model";
import {ContributionChannelProcessorLog} from "@app/shared/models/contribution-channel-processor-log.model";
import {FlowState} from "@app/shared/models/flow-state.enum";
import {TaskRemover} from "@app/shared/models/task-remover.model";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-processor-page',
    template: ''
})
export class ContributionChannelProcessorPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() contributionChannelProcessorTask!: ContributionChannelProcessorTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    totalDebit = 0;
    totalCredit = 0;
    totalEmployeeAmount: number = 0;
    totalEmployerAmount: number = 0;
    totalContributionAmount: number = 0;
    contributionChannelProcessor$!: Observable<ContributionChannelProcessor>;
    contributionChannelProcessor: ContributionChannelProcessor | null;
    contributionChannelProcessorTransactions$!: Observable<ContributionChannelProcessorTransaction[]>;
    rejectedContributions$: Observable<Contribution[]>;
    contributionSummaries$: Observable<ContributionChannelProcessorSummary[]>;
    logs$: Observable<ContributionChannelProcessorLog[]>;
    displayEditorDialog = false;
    displayEntryEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states = [FlowState.DRAFTED, FlowState.REGISTERED, FlowState.CHECKED, FlowState.APPROVED];

    constructor(public confirmationService: ConfirmationService,
                public depositService: DepositService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.contributionChannelProcessor = null;
        this.contributionChannelProcessorTransactions$ = this.store.pipe(select(selectContributionChannelProcessorTransactions));
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(processor: ContributionChannelProcessor) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributionChannelProcessorAction(processor));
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
        this.router.navigate(['deposit/contribution-channel-processors/inbox/assigned']);
    }

    process() {
        this.store.dispatch(processContributionChannelProcessorAction(this.contributionChannelProcessor));
    }

    scrub() {
        this.store.dispatch(scrubContributionChannelProcessorAction(this.contributionChannelProcessor));
    }

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeContributionChannelProcessorTaskAction({taskId: this.contributionChannelProcessorTask.taskId}));
            }
        });
    }

    releaseTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(releaseContributionChannelProcessorTaskAction({taskId: this.contributionChannelProcessorTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeContributionChannelProcessorTaskAction({taskId: this.contributionChannelProcessorTask.taskId, body: val}));
            }
        });
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

