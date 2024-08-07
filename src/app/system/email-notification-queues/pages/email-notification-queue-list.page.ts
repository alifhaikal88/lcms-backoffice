import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {EmailNotificationQueue, EmailNotificationQueueResult} from "@app/shared/models/email-notification-queue.model";
import {
    findPagedEmailNotificationQueuesAction,
    removeEmailNotificationQueueAction,
    saveEmailNotificationQueueAction,
    updateEmailNotificationQueueAction
} from "@app/system/email-notification-queues/store/email-notification-queue.action";
import {
    selectEmailNotificationQueueResult
} from "@app/system/email-notification-queues/store/email-notification-queue.selector";

@Component({
    selector: 'lcms-email-notification-queue-list-page',
    templateUrl: './email-notification-queue-list.page.html'
})
export class EmailNotificationQueueListPage implements OnInit {
    emailNotificationQueues$: Observable<EmailNotificationQueueResult>;
    selected!: EmailNotificationQueue;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.emailNotificationQueues$ = this.store.pipe(select(selectEmailNotificationQueueResult));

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
        this.store.dispatch(findPagedEmailNotificationQueuesAction({
            filter: this.searchForm.controls['filter'].value,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedEmailNotificationQueuesAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadEmailNotificationQueues($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedEmailNotificationQueuesAction({
            filter: '',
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

    update(configuration: EmailNotificationQueue) {
        this.selected = configuration;
        this.show();
    }

    onSave(configuration: EmailNotificationQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save EmailNotificationQueue',
            accept: () => {
                this.store.dispatch(saveEmailNotificationQueueAction(configuration));
            }
        });
    }

    onUpdate(configuration: EmailNotificationQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update EmailNotificationQueue',
            accept: () => {
                this.store.dispatch(updateEmailNotificationQueueAction(configuration));
            }
        });
    }

    onDelete(configuration: EmailNotificationQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete EmailNotificationQueue',
            accept: () => {
                this.store.dispatch(removeEmailNotificationQueueAction(configuration));
            }
        });
    }

    view(queue: EmailNotificationQueue) {
        this.router.navigate(['/system/email-notification-queues', queue.uuid]);
    }
}
