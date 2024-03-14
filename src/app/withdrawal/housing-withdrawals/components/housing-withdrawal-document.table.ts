import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {HousingWithdrawal} from "@app/shared/models/housing-withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {FormBuilder} from "@angular/forms";

@Component({
    selector: 'lcms-housing-withdrawal-document-table',
    templateUrl: './housing-withdrawal-document.table.html'
})
export class HousingWithdrawalDocumentTable implements OnDestroy {
    @Input() housingWithdrawal!: HousingWithdrawal | null;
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
