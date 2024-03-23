import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {
    startDividendCalculationTaskAction
} from '@app/dividend/dividend-calculations/store/dividend-calculation.action';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {DividendCalculationTaskStarter} from "@app/shared/models/dividend-calculation-task-starter.model";

@Component({
    selector: 'lcms-dividend-calculation-task-starter-page',
    templateUrl: './dividend-calculation-task-starter.page.html'
})
export class DividendCalculationTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            declaredDate: [null, Validators.required],
            year: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: DividendCalculationTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startDividendCalculationTaskAction(value));
    }
}
