import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {ProgramWithdrawal} from "@app/shared/models/program-withdrawal.model";
import {WithdrawalDocument} from "@app/shared/models/withdrawal-document.model";
import {FormBuilder, Validators} from "@angular/forms";

@Component({
    selector: 'lcms-program-withdrawal-document-table',
    templateUrl: './program-withdrawal-document.table.html'
})
export class ProgramWithdrawalDocumentTable implements OnDestroy {
    @Input() programWithdrawal!: ProgramWithdrawal | null;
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
