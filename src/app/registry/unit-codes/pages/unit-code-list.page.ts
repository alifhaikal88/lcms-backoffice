import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {UnitCode, UnitCodeResult} from '@app/shared/models/unit-code.model';
import {
    findPagedUnitCodesAction,
    removeUnitCodeAction,
    saveUnitCodeAction,
    updateUnitCodeAction
} from '@app/registry/unit-codes/store/unit-code.action';
import {selectUnitCodeResult} from '@app/registry/unit-codes/store/unit-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-unit-list-page',
    templateUrl: './unit-code-list.page.html'
})
export class UnitCodeListPage implements OnInit {
    unitCodes$: Observable<UnitCodeResult>;
    selected: UnitCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.unitCodes$ = this.store.pipe(select(selectUnitCodeResult));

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
        this.store.dispatch(findPagedUnitCodesAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedUnitCodesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].reset('');
    }

    loadUnitCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedUnitCodesAction({
            filter: this.searchForm.controls['filter'].value,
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

    update(unitCode: UnitCode) {
        this.selected = unitCode;
        this.show();
    }

    onSave(unitCode: UnitCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Unit Code',
            accept: () => {
                this.store.dispatch(saveUnitCodeAction(unitCode));
            }
        });
    }

    onUpdate(unitCode: UnitCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Unit Code',
            accept: () => {
                this.store.dispatch(updateUnitCodeAction(unitCode));
            }
        });
    }

    onDelete(unitCode: UnitCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Unit Code',
            accept: () => {
                this.store.dispatch(removeUnitCodeAction(unitCode));
            }
        });
    }

    view(unitCode: UnitCode) {
        this.router.navigate(['/registry/unit-code', unitCode.code]);
    }
}
