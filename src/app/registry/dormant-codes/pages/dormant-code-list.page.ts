import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {DormantCode, DormantCodeResult} from '@app/shared/models/dormant-code.model';
import {
    findPagedDormantCodesAction,
    removeDormantCodeAction,
    saveDormantCodeAction,
    updateDormantCodeAction
} from '@app/registry/dormant-codes/store/dormant-code.action';
import {selectDormantCodeResult} from '@app/registry/dormant-codes/store/dormant-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-dormant-list-page',
    templateUrl: './dormant-code-list.page.html'
})
export class DormantCodeListPage implements OnInit {
    dormantCodes$: Observable<DormantCodeResult>;
    selected: DormantCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.dormantCodes$ = this.store.pipe(select(selectDormantCodeResult));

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
        this.store.dispatch(findPagedDormantCodesAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedDormantCodesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadDormantCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedDormantCodesAction({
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

    edit(dormantCode: DormantCode) {
        this.selected = dormantCode;
        this.show();
    }

    onSave(dormantCode: DormantCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Dormant Code',
            accept: () => {
                this.store.dispatch(saveDormantCodeAction(dormantCode));
            }
        });
    }

    onUpdate(dormantCode: DormantCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Dormant Code',
            accept: () => {
                this.store.dispatch(updateDormantCodeAction(dormantCode));
            }
        });
    }

    onDelete(dormantCode: DormantCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Dormant Code',
            accept: () => {
                this.store.dispatch(removeDormantCodeAction(dormantCode));
            }
        });
    }

    view(dormantCode: DormantCode) {
        this.router.navigate(['/registry/dormant-code', dormantCode.code]);
    }

    protected readonly LIMIT = LIMIT;
}
