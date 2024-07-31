import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Store} from "@ngrx/store";
import {LIMIT} from "@app/app.constants";
import {ContributorAuditResult} from "@app/shared/models/contributor-audit.model";
import {Observable} from "rxjs";
import {Contributor} from "@app/shared/models/contributor.model";
import {findPagedContributorAuditsAction} from "@app/registry/contributors/store/contributor.action";
import {selectContributorAuditResult} from "@app/registry/contributors/store/contributor.selector";
import {subDays} from "date-fns/subDays";

@Component({
    selector: 'lcms-contributor-audit-viewer-dialog',
    templateUrl: './contributor-audit-viewer.dialog.html'
})

export class ContributorAuditViewerDialog implements OnInit, OnDestroy {

    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() contributor: Contributor;
    @Input() showDialog: boolean;
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();
    audits$: Observable<ContributorAuditResult>;

    constructor(public fb: FormBuilder,
                private store: Store<any>) {
        this.audits$ = this.store.select(selectContributorAuditResult);
    }

    ngOnInit() {
    }

    show() {
        this.store.dispatch(findPagedContributorAuditsAction({
            fromDate: subDays(new Date(), 2),
            toDate: subDays(new Date(), -2),
            contributor: this.contributor,
            limit: 100,
            page: 1,
        }))
    }

    load($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedContributorAuditsAction({
            fromDate: new Date(),
            toDate: new Date(),
            contributor: this.contributor,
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
