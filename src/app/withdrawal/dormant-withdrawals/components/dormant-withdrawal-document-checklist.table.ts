import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {DormantWithdrawal} from "@app/shared/models/dormant-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@Component({
    selector: 'lcms-dormant-withdrawal-document-checklist-table',
    templateUrl: './dormant-withdrawal-document-checklist.table.html'
})
export class DormantWithdrawalDocumentChecklistTable implements OnDestroy {
    @Input() dormantWithdrawal!: DormantWithdrawal | null;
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
