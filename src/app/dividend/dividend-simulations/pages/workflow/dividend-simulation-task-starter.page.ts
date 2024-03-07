import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {startDividendSimulationTaskAction} from '@app/dividend/dividend-simulations/store/dividend-simulation.action';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {DividendSimulationTaskStarter} from "@app/shared/models/dividend-simulation-task-starter.model";

@Component({
    selector: 'lcms-dividend-simulation-task-starter-page',
    templateUrl: './dividend-simulation-task-starter.page.html'
})
export class DividendSimulationTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            year: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: DividendSimulationTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startDividendSimulationTaskAction(value));
    }
}
