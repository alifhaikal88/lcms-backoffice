import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Partner} from "@app/shared/models/partner.model";
import {Store} from "@ngrx/store";
import {findPagedPartnerStatementsAction} from "@app/payment/partners/store/partner.action";
import {Observable} from "rxjs";
import {PartnerStatementResult} from "@app/shared/models/partner-statement.model";
import {selectpartnerStatementResult} from "@app/payment/partners/store/partner.selector";
import {LIMIT} from "@app/app.constants";
import {findPagedContributorAccountsAction} from "@app/registry/contributor-accounts/store/contributor-account.action";

@Component({
    selector: 'lcms-partner-statement-viewer-dialog',
    templateUrl: './partner-statement-viewer.dialog.html'
})

export class PartnerStatementViewerDialog implements OnInit, OnDestroy {

    @ViewChild('dlg', {static: true}) dialog: Dialog;
    @Input() partner: Partner;
    @Input() showDialog: boolean;
    @Output() hideDialog: EventEmitter<boolean> = new EventEmitter<boolean>();
    statements$: Observable<PartnerStatementResult>;

    constructor(public fb: FormBuilder,
                private store: Store<any>) {
        this.statements$ = this.store.select(selectpartnerStatementResult);
    }

    ngOnInit() {
    }

    show() {
        this.store.dispatch(findPagedPartnerStatementsAction({
            partner: this.partner,
            page: 1,
        }))
    }

    loadStatements($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedPartnerStatementsAction({
            partner: this.partner,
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
