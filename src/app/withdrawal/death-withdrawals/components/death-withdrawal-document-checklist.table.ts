import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {DeathWithdrawal} from "@app/shared/models/death-withdrawal.model";
import {FormBuilder} from "@angular/forms";
import {WithdrawalDocumentChecklist} from "@app/shared/models/withdrawal-document-checklist.model";

@Component({
    selector: 'lcms-death-withdrawal-document-checklist-table',
    templateUrl: './death-withdrawal-document-checklist.table.html'
})
export class DeathWithdrawalDocumentChecklistTable implements OnDestroy {
    @Input() deathWithdrawal!: DeathWithdrawal | null;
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
