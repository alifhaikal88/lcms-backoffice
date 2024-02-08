import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {PositionCode, PositionCodeResult} from '@app/shared/models/position-code.model';
import {
    findPagedPositionCodesAction,
    removePositionCodeAction,
    savePositionCodeAction,
    updatePositionCodeAction
} from '@app/registry/position-codes/state/position-code.action';
import {selectPositionCodeResult} from '@app/registry/position-codes/state/position-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-position-list-page',
    templateUrl: './position-code-list.page.html'
})
export class PositionCodeListPage implements OnInit {
    positionCodes$: Observable<PositionCodeResult>;
    selected: PositionCode | null = null;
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
    }

    search() {
        this.store.dispatch(findPagedPositionCodesAction({filter: this.searchForm.controls['filter'].value, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedPositionCodesAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadPositionCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedPositionCodesAction({
            filter: this.searchForm.controls['filter'].value,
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
            header: 'Save Position Code',
            accept: () => {
                this.store.dispatch(savePositionCodeAction(positionCode));
            }
        });
    }

    onUpdate(positionCode: PositionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Position Code',
            accept: () => {
                this.store.dispatch(updatePositionCodeAction(positionCode));
            }
        });
    }

    onDelete(positionCode: PositionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Position Code',
            accept: () => {
                this.store.dispatch(removePositionCodeAction(positionCode));
            }
        });
    }

    view(positionCode: PositionCode) {
        this.router.navigate(['/registry/position-code', positionCode.code]);
    }
}
