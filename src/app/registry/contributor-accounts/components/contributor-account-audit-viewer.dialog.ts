import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Store} from "@ngrx/store";
import {LIMIT} from "@app/app.constants";
import {Observable} from "rxjs";
import {ContributorAccountAuditResult} from "@app/shared/models/contributor-account-audit.model";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {
    findPagedContributorAccountAuditsAction
} from "@app/registry/contributor-accounts/store/contributor-account.action";
import {
    selectContributorAccountAuditResult
} from "@app/registry/contributor-accounts/store/contributor-account.selector";
import {subDays} from "date-fns/subDays";

@Component({
    selector: 'lcms-contributor-account-audit-viewer-dialog',
    templateUrl: './contributor-account-audit-viewer.dialog.html'
})

export class ContributorAccountAuditViewerDialog implements OnInit, OnDestroy {

    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() account: ContributorAccount;
    @Input() showDialog: boolean;
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();
    audits$: Observable<ContributorAccountAuditResult>;

    constructor(public fb: FormBuilder,
                private store: Store<any>) {
        this.audits$ = this.store.select(selectContributorAccountAuditResult);
    }

    ngOnInit() {
    }

    show() {
        this.store.dispatch(findPagedContributorAccountAuditsAction({
            fromDate: subDays(new Date(), 2),
            toDate: subDays(new Date(), -2),
            account: this.account,
            limit: 100,
            page: 1,
        }))
    }

    load($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedContributorAccountAuditsAction({
            fromDate: new Date(),
            toDate: new Date(),
            account: this.account,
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
