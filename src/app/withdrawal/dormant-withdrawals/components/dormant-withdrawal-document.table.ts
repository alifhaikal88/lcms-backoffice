import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {DormantWithdrawal} from "@app/shared/models/dormant-withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {FormBuilder} from "@angular/forms";

@Component({
    selector: 'lcms-dormant-withdrawal-document-table',
    templateUrl: './dormant-withdrawal-document.table.html'
})
export class DormantWithdrawalDocumentTable implements OnDestroy {
    @Input() dormantWithdrawal!: DormantWithdrawal | null;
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
