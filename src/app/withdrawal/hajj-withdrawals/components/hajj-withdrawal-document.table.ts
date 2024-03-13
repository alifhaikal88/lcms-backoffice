import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {HajjWithdrawal} from "@app/shared/models/hajj-withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {FormBuilder} from "@angular/forms";

@Component({
    selector: 'lcms-hajj-withdrawal-document-table',
    templateUrl: './hajj-withdrawal-document.table.html'
})
export class HajjWithdrawalDocumentTable implements OnDestroy {
    @Input() hajjWithdrawal!: HajjWithdrawal | null;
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
