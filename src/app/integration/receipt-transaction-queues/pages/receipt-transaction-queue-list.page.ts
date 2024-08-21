import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {
    ReceiptTransactionQueue,
    ReceiptTransactionQueueResult
} from "@app/shared/models/receipt-transaction-queue.model";
import {
    findPagedReceiptTransactionQueuesAction,
    removeReceiptTransactionQueueAction,
    saveReceiptTransactionQueueAction,
    updateReceiptTransactionQueueAction
} from "@app/integration/receipt-transaction-queues/store/receipt-transaction-queue.action";
import {
    selectReceiptTransactionQueueResult
} from "@app/integration/receipt-transaction-queues/store/receipt-transaction-queue.selector";

@Component({
    selector: 'lcms-receipt-transaction-queue-list-page',
    templateUrl: './receipt-transaction-queue-list.page.html'
})
export class ReceiptTransactionQueueListPage implements OnInit {
    receiptTransactionQueues$: Observable<ReceiptTransactionQueueResult>;
    selected!: ReceiptTransactionQueue;
    display: boolean = false;
    searchForm: FormGroup;
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.receiptTransactionQueues$ = this.store.pipe(select(selectReceiptTransactionQueueResult));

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
        this.store.dispatch(findPagedReceiptTransactionQueuesAction({
            filter: this.searchForm.controls['filter'].value,
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedReceiptTransactionQueuesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadReceiptTransactionQueues($event: any) {
        this.limit =  $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / this.limit) + 1;
        this.store.dispatch(findPagedReceiptTransactionQueuesAction({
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

    update(configuration: ReceiptTransactionQueue) {
        this.selected = configuration;
        this.show();
    }

    onSave(configuration: ReceiptTransactionQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save ReceiptTransactionQueue',
            accept: () => {
                this.store.dispatch(saveReceiptTransactionQueueAction(configuration));
            }
        });
    }

    onUpdate(configuration: ReceiptTransactionQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update ReceiptTransactionQueue',
            accept: () => {
                this.store.dispatch(updateReceiptTransactionQueueAction(configuration));
            }
        });
    }

    onDelete(configuration: ReceiptTransactionQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete ReceiptTransactionQueue',
            accept: () => {
                this.store.dispatch(removeReceiptTransactionQueueAction(configuration));
            }
        });
    }

    view(queue: ReceiptTransactionQueue) {
        this.router.navigate(['/integration/receipt-transaction-queues', queue.id]);
    }
}
