import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {EosCode, EosCodeResult} from '@app/shared/models/eos-code.model';
import {
    findPagedEosCodesAction,
    removeEosCodeAction,
    saveEosCodeAction,
    updateEosCodeAction
} from '@app/registry/eos-codes/store/eos-code.action';
import {selectEosCodeResult} from '@app/registry/eos-codes/store/eos-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-eos-list-page',
    templateUrl: './eos-code-list.page.html'
})
export class EosCodeListPage implements OnInit {
    eosCodes$: Observable<EosCodeResult>;
    selected: EosCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.eosCodes$ = this.store.pipe(select(selectEosCodeResult));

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
        this.store.dispatch(findPagedEosCodesAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedEosCodesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadEosCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedEosCodesAction({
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

    update(eosCode: EosCode) {
        this.selected = eosCode;
        this.show();
    }

    onSave(eosCode: EosCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Eos Code',
            accept: () => {
                this.store.dispatch(saveEosCodeAction(eosCode));
            }
        });
    }

    onUpdate(eosCode: EosCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Eos Code',
            accept: () => {
                this.store.dispatch(updateEosCodeAction(eosCode));
            }
        });
    }

    onDelete(eosCode: EosCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Eos Code',
            accept: () => {
                this.store.dispatch(removeEosCodeAction(eosCode));
            }
        });
    }

    view(eosCode: EosCode) {
        this.router.navigate(['/registry/eos-code', eosCode.code]);
    }
}
