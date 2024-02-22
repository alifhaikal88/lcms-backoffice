import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {startMonthlyClosingTaskAction} from '@app/accounting/monthly-closings/store/monthly-closing.action';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {MonthlyClosingTaskStarter} from "@app/shared/models/monthly-closing-task-starter.model";

@Component({
    selector: 'lcms-monthly-closing-task-starter-page',
    templateUrl: './monthly-closing-task-starter.page.html'
})

export class MonthlyClosingTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            month: [null, Validators.required],
            year: [null, Validators.required],
            description: [null, Validators.required],
            journalCategory: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: MonthlyClosingTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startMonthlyClosingTaskAction(value));
    }
}
