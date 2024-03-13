import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {HajjWithdrawal} from "@app/shared/models/hajj-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@Component({
    selector: 'lcms-hajj-withdrawal-document-checklist-table',
    templateUrl: './hajj-withdrawal-document-checklist.table.html'
})
export class HajjWithdrawalDocumentChecklistTable implements OnDestroy {
    @Input() hajjWithdrawal!: HajjWithdrawal | null;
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
