import {Component, OnInit} from '@angular/core';
import {ActivatedRoute} from '@angular/router';
import {Store} from '@ngrx/store';
import {AppState} from '@app/core/core.state';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {
    UserTransferApplicationTaskStarter
} from "@app/shared/models/user-transfer-application-task-starter.model";
import {
    startUserTransferApplicationTaskAction
} from "@app/identity/user-transfer-applications/store/user-transfer-application.action";

@Component({
    selector: 'lcms-user-transfer-application-task-starter-page',
    templateUrl: './user-transfer-application-task-starter.page.html'
})
export class UserTransferApplicationTaskStarterPage implements OnInit {

    editorForm: FormGroup;

    constructor(public route: ActivatedRoute,
                public fb: FormBuilder,
                public store: Store<AppState>) {
        this.editorForm = this.fb.group({
            user: [null, Validators.required],
            fromDepartment: [null, Validators.required],
            toDepartment: [null, Validators.required],
        });

    }

    ngOnInit(): void {
    }

    doDraft() {
        const value: UserTransferApplicationTaskStarter = {
            ...this.editorForm.value
        };
        this.store.dispatch(startUserTransferApplicationTaskAction(value));
    }
}
