import {AfterViewInit, ChangeDetectorRef, Component, Input, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Store} from '@ngrx/store';
import {Location} from '@angular/common';
import {ConfirmationService, MessageService} from 'primeng/api';
import {AppState} from '@app/core/core.state';
import {InputTextarea} from 'primeng/inputtextarea';
import {
    initHajjWithdrawal,
    HajjWithdrawal,
    HajjWithdrawalTaskSummary
} from "@app/shared/models/hajj-withdrawal.model";
import {startHajjWithdrawalTaskAction} from "@app/withdrawal/hajj-withdrawals/store/hajj-withdrawal.action";

@Component({
    selector: 'lcms-hajj-withdrawal-new-page',
    templateUrl: './hajj-withdrawal-new.page.html',
})
export class HajjWithdrawalNewPage implements OnInit, AfterViewInit {
    @Input() HajjWithdrawalTask!: HajjWithdrawalTaskSummary;
    @ViewChild('descRef') descElm!: InputTextarea;
    mainForm: FormGroup;

    constructor(public messageService: MessageService,
                public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public location: Location,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef) {
        this.mainForm = this.fb.group({
            id: [null],
            referenceNo: [null],
            description: [null],
            totalAmount: [0],
            deposit: [null],
        });
    }

    ngOnInit() {
    }

    ngAfterViewInit() {
        setTimeout(() => {
            (<any>this.descElm).nativeElement.focus();
        }, 0);
    }

    completeTask() {
        if (this.validateDocument()) {
            this.confirmationService.confirm({
                message: 'Anda pasti semua maklumat yang dimasukkan adalah tepat?',
                acceptLabel: 'Ya',
                rejectLabel: 'Tidak',
                accept: () => {

                    const HajjWithdrawal: HajjWithdrawal = <HajjWithdrawal>{
                        ...initHajjWithdrawal,
                        ...this.mainForm.value,
                    };
                    this.store.dispatch(startHajjWithdrawalTaskAction(HajjWithdrawal));
                }
            });
        }
    }

    validateDocument() {
        return true;
    }

    goBack() {
        this.location.back();
    }
}
