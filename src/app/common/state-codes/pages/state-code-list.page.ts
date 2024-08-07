import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {
    findPagedStateCodesAction,
    removeStateCodeAction,
    saveStateCodeAction,
    updateStateCodeAction
} from '@app/common/state-codes/store/state-code.action';
import {selectStateCodeResult} from '@app/common/state-codes/store/state-code.selector';
import {StateCode, StateCodeResult} from '@app/shared/models/state-code.model';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-state-list-page',
    templateUrl: './state-code-list.page.html'
})
export class StateCodeListPage implements OnInit {
    stateCodes$: Observable<StateCodeResult>;
    selected!: StateCode;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.stateCodes$ = this.store.pipe(select(selectStateCodeResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
        this.search();
        console.log(this.searchForm.value);  // Initial log to see what the form starts with

        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            console.log(this.searchForm.value);  // Logs form values on every change after debouncing
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    search() {
        this.store.dispatch(findPagedStateCodesAction({
            filter: this.searchForm.controls['filter'].value,
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedStateCodesAction({
            filter: '',
            limit: 100,
            page: 1
        }));
        this.searchForm.controls['filter'].setValue('');
    }

    loadStateCodes($event: any) {
        const limit = $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedStateCodesAction({
            filter: '',
            limit: limit,
            page: computedPage,
        }));
    }

    show(): void {
        this.display = true;
    }

    hide(): void {
        this.display = false;
    }

    add() {
        this.selected = null;
        this.show();
    }

    update(stateCode: StateCode) {
        this.selected = stateCode;
        this.show();
    }

    onSave(stateCode: StateCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save State Code',
            accept: () => {
                this.store.dispatch(saveStateCodeAction(stateCode));
            }
        });
    }

    onUpdate(stateCode: StateCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update State Code',
            accept: () => {
                this.store.dispatch(updateStateCodeAction(stateCode));
            }
        });
    }

    onDelete(stateCode: StateCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete State Code',
            accept: () => {
                this.store.dispatch(removeStateCodeAction(stateCode));
            }
        });
    }

    view(stateCode: StateCode) {
        this.router.navigate(['/data-management/state-codes', stateCode.code]);
    }

    protected readonly LIMIT = LIMIT;
}
