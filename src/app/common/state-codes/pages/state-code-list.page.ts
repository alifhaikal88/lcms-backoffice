import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {BreadcrumbService} from '@app/services/breadcrumb.service';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {
    findPagedStateCodesAction,
    removeStateCodeAction,
    saveStateCodeAction,
    updateStateCodeAction
} from '@app/common/state-codes/state/state-code.action';
import {selectStateCodeResult} from '@app/common/state-codes/state/state-code.selector';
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
    breadcrumbs = [
        {label: 'Home'},
        {label: 'Data Management', routerLink: ['/data-management']},
        {
            label: 'State Codes',
            routerLink: ['/data-management/state-codes']
        }
    ];

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private breadcrumbService: BreadcrumbService,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.breadcrumbService.setItems(this.breadcrumbs);
        this.stateCodes$ = this.store.pipe(select(selectStateCodeResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
    }

    search() {
        this.store.dispatch(findPagedStateCodesAction({filter: this.searchForm.controls['filter'].value, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedStateCodesAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadStateCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedStateCodesAction({
            filter: '',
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
        //this.selected = null;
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
}
