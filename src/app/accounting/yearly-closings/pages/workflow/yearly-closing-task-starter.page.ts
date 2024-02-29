import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {startYearlyClosingTaskAction} from '@app/accounting/yearly-closings/store/yearly-closing.action';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {YearlyClosingTaskStarter} from "@app/shared/models/yearly-closing-task-starter.model";

@Component({
    selector: 'lcms-yearly-closing-task-starter-page',
    templateUrl: './yearly-closing-task-starter.page.html'
})

export class YearlyClosingTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            closingYear: [null, Validators.required],
            openingYear: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: YearlyClosingTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startYearlyClosingTaskAction(value));
    }
}
