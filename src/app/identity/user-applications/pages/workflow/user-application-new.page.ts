import {AfterViewInit, ChangeDetectorRef, Component, Input, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Store} from '@ngrx/store';
import {Location} from '@angular/common';
import {ConfirmationService, MessageService} from 'primeng/api';
import {AppState} from '@app/core/core.state';
import {InputTextarea} from 'primeng/inputtextarea';
import {
    initUserApplication,
    UserApplication,
    UserApplicationTaskSummary
} from "@app/shared/models/user-application.model";
import {startUserApplicationTaskAction} from "@app/identity/user-applications/store/user-application.action";

@Component({
    selector: 'lcms-user-application-new-page',
    templateUrl: './user-application-new.page.html',
})
export class UserApplicationNewPage implements OnInit, AfterViewInit {
    @Input() UserApplicationTask!: UserApplicationTaskSummary;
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

                    const UserApplication: UserApplication = <UserApplication>{
                        ...initUserApplication,
                        ...this.mainForm.value,
                    };
                    this.store.dispatch(startUserApplicationTaskAction(UserApplication));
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
