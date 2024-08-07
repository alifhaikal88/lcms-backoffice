import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {
    ApplicationNotificationQueue,
    ApplicationNotificationQueueResult
} from "@app/shared/models/application-notification-queue.model";
import {
    findPagedApplicationNotificationQueuesAction,
    removeApplicationNotificationQueueAction,
    saveApplicationNotificationQueueAction,
    updateApplicationNotificationQueueAction
} from "@app/system/application-notification-queues/store/application-notification-queue.action";
import {
    selectApplicationNotificationQueueResult
} from "@app/system/application-notification-queues/store/application-notification-queue.selector";

@Component({
    selector: 'lcms-application-notification-queue-list-page',
    templateUrl: './application-notification-queue-list.page.html'
})
export class ApplicationNotificationQueueListPage implements OnInit {
    applicationNotificationQueues$: Observable<ApplicationNotificationQueueResult>;
    selected!: ApplicationNotificationQueue;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.applicationNotificationQueues$ = this.store.pipe(select(selectApplicationNotificationQueueResult));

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
        this.store.dispatch(findPagedApplicationNotificationQueuesAction({
            filter: this.searchForm.controls['filter'].value,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedApplicationNotificationQueuesAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadApplicationNotificationQueues($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedApplicationNotificationQueuesAction({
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

    update(configuration: ApplicationNotificationQueue) {
        this.selected = configuration;
        this.show();
    }

    onSave(configuration: ApplicationNotificationQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save ApplicationNotificationQueue',
            accept: () => {
                this.store.dispatch(saveApplicationNotificationQueueAction(configuration));
            }
        });
    }

    onUpdate(configuration: ApplicationNotificationQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update ApplicationNotificationQueue',
            accept: () => {
                this.store.dispatch(updateApplicationNotificationQueueAction(configuration));
            }
        });
    }

    onDelete(configuration: ApplicationNotificationQueue): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete ApplicationNotificationQueue',
            accept: () => {
                this.store.dispatch(removeApplicationNotificationQueueAction(configuration));
            }
        });
    }

    view(queue: ApplicationNotificationQueue) {
        this.router.navigate(['/system/application-notification-queues', queue.uuid]);
    }
}
