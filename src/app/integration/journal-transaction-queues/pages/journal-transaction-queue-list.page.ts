import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {
    JournalTransactionQueue,
    JournalTransactionQueueResult
} from "@app/shared/models/journal-transaction-queue.model";
import {
    findPagedJournalTransactionQueuesAction,
    removeJournalTransactionQueueAction,
    saveJournalTransactionQueueAction,
    updateJournalTransactionQueueAction
} from "@app/integration/journal-transaction-queues/store/journal-transaction-queue.action";
import {
    selectJournalTransactionQueueResult
} from "@app/integration/journal-transaction-queues/store/journal-transaction-queue.selector";

@Component({
    selector: 'lcms-journal-transaction-queue-list-page',
    templateUrl: './journal-transaction-queue-list.page.html'
})
export class JournalTransactionQueueListPage implements OnInit {
    journalTransactionQueues$: Observable<JournalTransactionQueueResult>;
    selected!: JournalTransactionQueue;
    display: boolean = false;
    searchForm: FormGroup;
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.journalTransactionQueues$ = this.store.pipe(select(selectJournalTransactionQueueResult));

        this.searchForm = this.fb.group({
            filter: ['']
        });
    }

    ngOnInit(): void {
        this.search();
        this.searchForm.valueChanges.pipe(
            debounceTime(300)  // Waits for 300ms after the last keystroke before emitting the latest string
        ).subscribe(() => {
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    // search() {
    //     this.store.dispatch(findPagedJournalTransactionQueuesAction({
    //         filter: this.searchForm.controls['filter'].value,
    //         limit: 100,
    //         page: 1
    //     }));
    // }

    search() {
        this.store.dispatch(findPagedJournalTransactionQueuesAction({
            filter: this.searchForm.controls['filter'].value,
            limit: this.LIMIT,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedJournalTransactionQueuesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadJournalTransactionQueues($event: any) {
        this.limit =  $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / this.limit) + 1;
        this.store.dispatch(findPagedJournalTransactionQueuesAction({
            filter: '',
            limit: this.limit,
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

    update(configuration: JournalTransactionQueue) {
        this.selected = configuration;
        this.show();
    }

    onSave(configuration: JournalTransactionQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save JournalTransactionQueue',
            accept: () => {
                this.store.dispatch(saveJournalTransactionQueueAction(configuration));
            }
        });
    }

    onUpdate(configuration: JournalTransactionQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update JournalTransactionQueue',
            accept: () => {
                this.store.dispatch(updateJournalTransactionQueueAction(configuration));
            }
        });
    }

    onDelete(configuration: JournalTransactionQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete JournalTransactionQueue',
            accept: () => {
                this.store.dispatch(removeJournalTransactionQueueAction(configuration));
            }
        });
    }

    view(queue: JournalTransactionQueue) {
        this.router.navigate(['/integration/journal-transaction-queues', queue.id]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
