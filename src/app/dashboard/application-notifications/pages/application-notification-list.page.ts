import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {
    ApplicationNotification,
    ApplicationNotificationResult
} from "@app/shared/models/application-notification.model";
import {
    selectApplicationNotificationResult
} from "@app/dashboard/application-notifications/store/application-notification.selector";
import {
    dismissApplicationNotificationAction,
    findPagedApplicationNotificationsAction
} from "@app/dashboard/application-notifications/store/application-notification.action";

@Component({
    selector: 'lcms-application-notification-list-page',
    templateUrl: './application-notification-list.page.html'
})
export class ApplicationNotificationListPage implements OnInit {
    applicationNotifications$: Observable<ApplicationNotificationResult>;
    selected!: ApplicationNotification;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.applicationNotifications$ = this.store.pipe(select(selectApplicationNotificationResult));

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
        this.store.dispatch(findPagedApplicationNotificationsAction({
            filter: this.searchForm.controls['filter'].value,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedApplicationNotificationsAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadApplicationNotifications($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedApplicationNotificationsAction({
            filter: '',
            page: computedPage,
        }));
    }

    onDismiss(notification: ApplicationNotification) {
        this.store.dispatch(dismissApplicationNotificationAction(notification));
    }
}
