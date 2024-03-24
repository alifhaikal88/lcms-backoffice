import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {EosWithdrawal} from "@app/shared/models/eos-withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {FormBuilder} from "@angular/forms";

@Component({
    selector: 'lcms-eos-withdrawal-document-table',
    templateUrl: './eos-withdrawal-document.table.html'
})
export class EosWithdrawalDocumentTable implements OnDestroy {
    @Input() eosWithdrawal!: EosWithdrawal | null;
    @Input() withdrawalDocuments!: WithdrawalDocument[];
    @Output() onView: EventEmitter<WithdrawalDocument> = new EventEmitter<WithdrawalDocument>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
    }

    view(document: WithdrawalDocument): void {
        this.onView.emit(document);
    }

    ngOnDestroy() {
    }

}
