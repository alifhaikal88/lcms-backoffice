import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';
import {ContributionChannelProcessor} from "@app/shared/models/contribution-channel-processor.model";
import {
    selectContributionChannelProcessor,
    selectContributionChannelProcessorLogs,
    selectContributionChannelProcessorSummaries,
    selectContributionChannelProcessorTransactions,
    selectRejectedContributions
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {
    findContributionChannelProcessorByUuidAction,
    findContributionChannelProcessorLogsAction, findContributionChannelProcessorSummariesAction,
    findContributionChannelProcessorTransactionsAction,
    findRejectedContributionsAction,
    flipContributionChannelProcessorAction,
    generateContributionChannelProcessorAction,
    processContributionChannelProcessorAction,
    recalculateContributionChannelProcessorAction,
    resolveContributionChannelProcessorAction,
    validateContributionChannelProcessorAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {ContributionChannelProcessorLog} from "@app/shared/models/contribution-channel-processor-log.model";
import {Contribution} from "@app/shared/models/contribution.model";
import {
    ContributionChannelProcessorTransaction
} from "@app/shared/models/contribution-channel-processor-transaction.model";
import {
    selectContributionVerificationTransactions
} from "@app/deposit/contribution-verifications/store/contribution-verification.selector";
import {ContributionChannelProcessorSummary} from "@app/shared/models/contribution-channel-processor-summary.model";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-processor-detail-page',
    templateUrl: './contribution-channel-processor-detail.page.html',
})
export class ContributionChannelProcessorDetailPage implements OnInit, OnDestroy {
    processor$: Observable<ContributionChannelProcessor>;
    processor!: ContributionChannelProcessor;
    rejectedContributions$: Observable<Contribution[]>;
    contributionTransactions$: Observable<ContributionChannelProcessorTransaction[]>;
    contributionSummaries$: Observable<ContributionChannelProcessorSummary[]>;
    logs$: Observable<ContributionChannelProcessorLog[]>;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];
    totalEmployeeAmount: number = 0;
    totalEmployerAmount: number = 0;
    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.processor$ = this.store.pipe(select(selectContributionChannelProcessor));
        this.contributionTransactions$ = this.store.pipe(select(selectContributionChannelProcessorTransactions));
        this.contributionSummaries$ = this.store.pipe(select(selectContributionChannelProcessorSummaries));
        this.logs$ = this.store.pipe(select(selectContributionChannelProcessorLogs));
        this.rejectedContributions$ = this.store.pipe(select(selectRejectedContributions));

        this.editorForm = this.fb.group({
            voucherNo: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.initializeActionMenu();
        this.initializePrintMenu();

        this.route.params.pipe(
            untilDestroyed(this))
            .subscribe((params) => {
                const uuid = params['uuid'];
                this.store.dispatch(findContributionChannelProcessorByUuidAction({uuid: uuid}));
            });

        this.processor$.pipe(
            untilDestroyed(this),
            filter(processor => processor.id != null))
            .subscribe(processor => {
                this.processor = processor;
                this.store.dispatch(findRejectedContributionsAction(processor));
                this.store.dispatch(findContributionChannelProcessorTransactionsAction(processor));
                this.store.dispatch(findContributionChannelProcessorSummariesAction(processor));
                this.store.dispatch(findContributionChannelProcessorLogsAction(processor));
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    update() {
        const payload = {...this.processor, ...this.editorForm.value};
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
            }
        });
    }

    initializePrintMenu() {
        this.printMenuItems = [];
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'generate',
                label: 'Generate',
                command: (e) => this.doGenerate()
            },
            {
                id: 'flip',
                label: 'Flip',
                command: (e) => this.doFlip()
            },
            {
                id: 'validate',
                label: 'Validate',
                command: (e) => this.doValidate()
            },
            {
                id: 'resolve',
                label: 'Resolve',
                command: (e) => this.doResolve()
            },
            {
                id: 'recalculate',
                label: 'Recalculate',
                command: (e) => this.doRecalculate()
            },
            {
                id: 'process',
                label: 'Process',
                command: (e) => this.doProcess()
            },
        ];
    }

    setupActionMenu() {
    }

    onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
        event.stopPropagation();
        event.preventDefault();
        if (contextMenu?.model?.length !== 0) {
            contextMenu.show(event);
        }
    }

    doValidate() {
        this.store.dispatch(validateContributionChannelProcessorAction(this.processor));
    }

    doResolve() {
        this.store.dispatch(resolveContributionChannelProcessorAction(this.processor));
    }

    doFlip() {
        this.store.dispatch(flipContributionChannelProcessorAction(this.processor));
    }

    doRecalculate() {
        this.store.dispatch(recalculateContributionChannelProcessorAction(this.processor));
    }

    doProcess() {
        this.store.dispatch(processContributionChannelProcessorAction(this.processor));
    }

    doGenerate() {
        this.store.dispatch(generateContributionChannelProcessorAction(this.processor));
    }

    back() {
        this.router.navigate(['deposit/contribution-channel-processors']);
    }

    ngOnDestroy(): void {
    }
}
