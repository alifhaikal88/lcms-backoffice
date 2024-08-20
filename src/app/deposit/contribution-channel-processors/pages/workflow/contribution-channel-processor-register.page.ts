import {AfterViewInit, Component, OnInit} from '@angular/core';
import {TaskRemover} from '@app/shared/models/task-remover.model';
import {ContextMenu} from 'primeng/contextmenu';
import {select} from '@ngrx/store';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {
    ContributionChannelProcessorPage
} from "@app/deposit/contribution-channel-processors/pages/workflow/contribution-channel-processor.page";
import {
    completeContributionChannelProcessorTaskAction,
    findContributionChannelProcessorLogsAction,
    findContributionChannelProcessorSummariesAction,
    findContributionChannelProcessorTransactionsAction,
    findRejectedContributionsAction,
    removeContributionChannelProcessorTaskAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {
    selectContributionChannelProcessor,
    selectContributionChannelProcessorLogs,
    selectContributionChannelProcessorSummaries,
    selectContributionChannelProcessorTransactions,
    selectRejectedContributions,
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-processor-register-page',
    templateUrl: './contribution-channel-processor-register.page.html',
})
export class ContributionChannelProcessorRegisterPage extends ContributionChannelProcessorPage implements OnInit, AfterViewInit {

    override ngOnInit() {
        this.contributionChannelProcessor$ = this.store.pipe(select(selectContributionChannelProcessor));
        this.contributionChannelProcessorTransactions$ = this.store.pipe(select(selectContributionChannelProcessorTransactions));
        this.contributionSummaries$ = this.store.pipe(select(selectContributionChannelProcessorSummaries));
        this.logs$ = this.store.pipe(select(selectContributionChannelProcessorLogs));
        this.rejectedContributions$ = this.store.pipe(select(selectRejectedContributions));

        this.contributionChannelProcessor$.pipe(untilDestroyed(this)).subscribe(processor => {
            console.log(this.contributionChannelProcessor);
            this.contributionChannelProcessor = processor;
            if (this.contributionChannelProcessor && this.contributionChannelProcessor.referenceNo) {
                this.store.dispatch(findRejectedContributionsAction(processor));
                this.store.dispatch(findContributionChannelProcessorTransactionsAction(processor));
                this.store.dispatch(findContributionChannelProcessorSummariesAction(processor));
                this.store.dispatch(findContributionChannelProcessorLogsAction(processor));
                this.store.dispatch(findContributionChannelProcessorTransactionsAction(this.contributionChannelProcessor));
                this.initializeActionMenu();
                this.initializePrintMenu();
            }
        });
    }

    override ngAfterViewInit() {
    }

    initializePrintMenu() {
        this.printMenuItems = [
            {
                id: 'print',
                label: 'Print',
                command: (e) => this.downloadOrder()
            },
        ];
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'removeTask',
                label: 'Remove Task',
                command: (e) => this.removeTask({removeComment: 'Removed'})
            },
            {
                id: 'edit',
                label: 'Edit',
                command: (e) => this.showEditorDialog()
            },
            {
                id: 'generate',
                label: 'Generate Test',
                command: (e) => this.generate()
            },
            {
                id: 'recalculate',
                label: 'Recalculate',
                command: (e) => this.recalculate()
            },
            {
                id: 'process',
                label: 'Process',
                command: (e) => this.process()
            },
            {
                id: 'scrub',
                label: 'Scrub',
                command: (e) => this.scrub()
            },
            {
                id: 'about',
                label: 'About',
                command: (e) => this.showAboutDialog()
            },
        ];
    }

    setupActionMenu() {
    }


    onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
        event.stopPropagation();
        event.preventDefault();
        if (contextMenu?.model?.length !== 0) {
            contextMenu?.show(event);
        }
    }

    downloadOrder() {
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

}
