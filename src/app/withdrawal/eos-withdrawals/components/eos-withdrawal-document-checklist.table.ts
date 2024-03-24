import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {EosWithdrawal} from "@app/shared/models/eos-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@Component({
    selector: 'lcms-eos-withdrawal-document-checklist-table',
    templateUrl: './eos-withdrawal-document-checklist.table.html'
})
export class EosWithdrawalDocumentChecklistTable implements OnDestroy {
    @Input() eosWithdrawal!: EosWithdrawal | null;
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
