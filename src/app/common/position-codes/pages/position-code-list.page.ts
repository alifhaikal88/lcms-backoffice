import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {
    findPagedPositionCodesAction,
    removePositionCodeAction,
    savePositionCodeAction,
    updatePositionCodeAction
} from '@app/common/position-codes/store/position-code.action';
import {selectPositionCodeResult} from '@app/common/position-codes/store/position-code.selector';
import {PositionCode, PositionCodeResult} from '@app/shared/models/position-code.model';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-state-list-page',
    templateUrl: './position-code-list.page.html'
})
export class PositionCodeListPage implements OnInit {
    positionCodes$: Observable<PositionCodeResult>;
    selected!: PositionCode;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.positionCodes$ = this.store.pipe(select(selectPositionCodeResult));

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
        this.store.dispatch(findPagedPositionCodesAction({
            filter: this.searchForm.controls['filter'].value,
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedPositionCodesAction({
            filter: '',
            limit: 100,
            page: 1
        }));
        this.searchForm.controls['filter'].setValue('');
    }

    loadPositionCodes($event: any) {
        const limit = $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedPositionCodesAction({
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

    update(positionCode: PositionCode) {
        this.selected = positionCode;
        this.show();
    }

    onSave(positionCode: PositionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save State Code',
            accept: () => {
                this.store.dispatch(savePositionCodeAction(positionCode));
            }
        });
    }

    onUpdate(positionCode: PositionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update State Code',
            accept: () => {
                this.store.dispatch(updatePositionCodeAction(positionCode));
            }
        });
    }

    onDelete(positionCode: PositionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete State Code',
            accept: () => {
                this.store.dispatch(removePositionCodeAction(positionCode));
            }
        });
    }

    view(positionCode: PositionCode) {
        this.router.navigate(['/data-management/position-codes', positionCode.code]);
    }

    protected readonly LIMIT = LIMIT;
}
