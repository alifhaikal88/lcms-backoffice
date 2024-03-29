import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {FiftyWithdrawal} from "@app/shared/models/fifty-withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {FormBuilder} from "@angular/forms";

@Component({
    selector: 'lcms-fifty-withdrawal-document-table',
    templateUrl: './fifty-withdrawal-document.table.html'
})
export class FiftyWithdrawalDocumentTable implements OnDestroy {
    @Input() fiftyWithdrawal!: FiftyWithdrawal | null;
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
