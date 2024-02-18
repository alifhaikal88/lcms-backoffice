import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {ContributionChannel} from '@app/shared/models/contribution-channel.model';
import {
    selectContributionChannel,
} from '@app/deposit/contribution-channels/state/contribution-channel.selector';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';
import {ContributionChannelProcessor} from "@app/shared/models/contribution-channel-processor.model";
import {
    selectContributionChannelProcessor, selectContributionChannelProcessorLogs
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {
    findContributionChannelProcessorByUuidAction,
    findContributionChannelProcessorLogsAction,
    generateContributionChannelProcessorAction,
    resolveContributionChannelProcessorAction,
    validateContributionChannelProcessorAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {ContributionChannelProcessorLog} from "@app/shared/models/contribution-channel-processor-log.model";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-processor-detail-page',
    templateUrl: './contribution-channel-processor-detail.page.html',
})
export class ContributionChannelProcessorDetailPage implements OnInit, OnDestroy {
    processor$: Observable<ContributionChannelProcessor>;
    processor!: ContributionChannelProcessor;
    logs$: Observable<ContributionChannelProcessorLog[]>;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.processor$ = this.store.pipe(select(selectContributionChannelProcessor));
        this.logs$ = this.store.pipe(select(selectContributionChannelProcessorLogs));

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
                id: 'generate',
                label: 'Generate',
                command: (e) => this.doGenerate()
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

    doValidate(){
        this.store.dispatch(validateContributionChannelProcessorAction(this.processor));
    }
    doResolve(){
        this.store.dispatch(resolveContributionChannelProcessorAction(this.processor));
    }
    doGenerate(){
        this.store.dispatch(generateContributionChannelProcessorAction(this.processor));
    }

    back() {
        this.router.navigate(['deposit/contribution-channel-processors']);
    }

    ngOnDestroy(): void {
    }
}
