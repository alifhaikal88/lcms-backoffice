import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Store} from "@ngrx/store";
import {LIMIT} from "@app/app.constants";
import {Observable} from "rxjs";
import {ContributorServiceAuditResult} from "@app/shared/models/contributor-service-audit.model";
import {
    findPagedContributorServiceAuditsAction
} from "@app/registry/contributor-services/store/contributor-service.action";
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {
    selectContributorServiceAuditResult
} from "@app/registry/contributor-services/store/contributor-service.selector";
import {subDays} from "date-fns/subDays";

@Component({
    selector: 'lcms-contributor-service-audit-viewer-dialog',
    templateUrl: './contributor-service-audit-viewer.dialog.html'
})

export class ContributorServiceAuditViewerDialog implements OnInit, OnDestroy {

    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() service: ContributorService;
    @Input() showDialog: boolean;
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();
    audits$: Observable<ContributorServiceAuditResult>;

    constructor(public fb: FormBuilder,
                private store: Store<any>) {
        this.audits$ = this.store.select(selectContributorServiceAuditResult);
    }

    ngOnInit() {
    }

    show() {
        this.store.dispatch(findPagedContributorServiceAuditsAction({
            fromDate: subDays(new Date(), 2),
            toDate: subDays(new Date(), -2),
            service: this.service,
            limit: 100,
            page: 1,
        }))
    }

    load($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedContributorServiceAuditsAction({
            fromDate: new Date(),
            toDate: new Date(),
            service: this.service,
            limit: limit,
            page: computedPage,
        }))
    }

    hide() {
        this.showDialog = false;
        this.hideDialog.emit(this.showDialog);
    }

    ngOnDestroy() {
    }
}
