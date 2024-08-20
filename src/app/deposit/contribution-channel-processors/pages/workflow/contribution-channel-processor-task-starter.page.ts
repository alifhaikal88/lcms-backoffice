import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {
    ContributionChannelProcessorTaskStarter
} from "@app/shared/models/contribution-channel-processor-task-starter.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    startContributionChannelProcessorTaskAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {DATE_FORMAT} from "@app/app.constants";

@Component({
    selector: 'lcms-contribution-channel-processor-task-starter-page',
    templateUrl: './contribution-channel-processor-task-starter.page.html'
})

export class ContributionChannelProcessorTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            month: [null, Validators.required],
            year: [null, Validators.required],
            totalReceivedAmount: [0.00, Validators.required],
            channel: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: ContributionChannelProcessorTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startContributionChannelProcessorTaskAction(value));

    }

    protected readonly DATE_FORMAT = DATE_FORMAT;
}
