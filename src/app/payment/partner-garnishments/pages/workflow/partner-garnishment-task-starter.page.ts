import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {startPartnerGarnishmentTaskAction} from '@app/payment/partner-garnishments/store/partner-garnishment.action';
import {PartnerGarnishmentTaskStarter} from "@app/shared/models/partner-garnishment-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {DATE_FORMAT} from "@app/app.constants";

@Component({
    selector: 'lcms-partner-garnishment-task-starter-page',
    templateUrl: './partner-garnishment-task-starter.page.html'
})

export class PartnerGarnishmentTaskStarterPage implements OnInit {
    editorForm: FormGroup;
    totalAmount: number = 0;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            account: [null, Validators.required],
            partner: [null, Validators.required],
        });
    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: PartnerGarnishmentTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startPartnerGarnishmentTaskAction(value));
    }

    protected readonly DATE_FORMAT = DATE_FORMAT;
}
