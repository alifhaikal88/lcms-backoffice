import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {
    findPagedEventsAction,
    removeEventAction,
    saveEventAction,
    updateEventAction
} from '@app/maintenance/events/state/event.action';
import {selectEventResult} from '@app/maintenance/events/state/event.selector';
import {Event, EventResult} from '@app/shared/models/event.model';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-event-list-page',
    templateUrl: './event-list.page.html'
})
export class EventListPage implements OnInit {
    events$: Observable<EventResult>;
    selected!: Event;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.events$ = this.store.pipe(select(selectEventResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
    }

    search() {
        this.store.dispatch(findPagedEventsAction({filter: this.searchForm.controls['filter'].value, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedEventsAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadEvents($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedEventsAction({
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

    update(event: Event) {
        this.selected = event;
        this.show();
    }

    onSave(event: Event): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save State Code',
            accept: () => {
                this.store.dispatch(saveEventAction(event));
            }
        });
    }

    onUpdate(event: Event): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update State Code',
            accept: () => {
                this.store.dispatch(updateEventAction(event));
            }
        });
    }

    onDelete(event: Event): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete State Code',
            accept: () => {
                this.store.dispatch(removeEventAction(event));
            }
        });
    }

    view(event: Event) {
        this.router.navigate(['/data-management/events', event.code]);
    }
}
