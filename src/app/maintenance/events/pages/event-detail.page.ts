import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Event} from '@app/shared/models/event.model';
import {
    selectEvent,
} from '@app/maintenance/events/state/event.selector';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';
import {findEventByCodeAction} from "@app/maintenance/events/state/event.action";

@UntilDestroy()
@Component({
    selector: 'lcms-event-detail-page',
    templateUrl: './event-detail.page.html',
})
export class EventDetailPage implements OnInit, OnDestroy {
    event$: Observable<Event>;
    event!: Event;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.event$ = this.store.pipe(select(selectEvent));
    }

    ngOnInit(): void {
        this.initializeActionMenu();
        this.initializePrintMenu();

        this.route.params.pipe(
            untilDestroyed(this))
            .subscribe((params) => {
                const code = params['code'];
                this.store.dispatch(findEventByCodeAction({code: code}));
            });

        this.event$.pipe(
            untilDestroyed(this),
            filter(event => event.id != null))
            .subscribe(event => {
                this.event = event;
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    initializePrintMenu() {
        this.printMenuItems = [];
    }

    initializeActionMenu() {
        this.actionMenuItems = [];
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

    downloadOrder() {

    }

    back() {
        this.router.navigate(['registry/events']);
    }

    ngOnDestroy(): void {
    }
}
