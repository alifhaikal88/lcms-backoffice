import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {HousingWithdrawal} from "@app/shared/models/housing-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@Component({
    selector: 'lcms-housing-withdrawal-document-checklist-table',
    templateUrl: './housing-withdrawal-document-checklist.table.html'
})
export class HousingWithdrawalDocumentChecklistTable implements OnDestroy {
    @Input() housingWithdrawal!: HousingWithdrawal | null;
    @Input() withdrawalDocumentChecklists!: WithdrawalDocumentChecklist[];
    @Output() onView: EventEmitter<WithdrawalDocumentChecklist> = new EventEmitter<WithdrawalDocumentChecklist>();

    constructor(public fb: FormBuilder) {
    }

    ngOnInit() {
    }

    view(documentChecklist: WithdrawalDocumentChecklist): void {
        this.onView.emit(documentChecklist);
    }

    ngOnDestroy() {
    }

}
