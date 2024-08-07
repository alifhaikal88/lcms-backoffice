import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {
    findPagedUniversityCodesAction,
    removeUniversityCodeAction,
    saveUniversityCodeAction,
    updateUniversityCodeAction
} from '@app/withdrawal/university-codes/store/university-code.action';
import {selectUniversityCodeResult} from '@app/withdrawal/university-codes/store/university-code.selector';
import {UniversityCode, UniversityCodeResult} from '@app/shared/models/university-code.model';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-university-list-page',
    templateUrl: './university-code-list.page.html'
})
export class UniversityCodeListPage implements OnInit {
    universityCodes$: Observable<UniversityCodeResult>;
    selected!: UniversityCode;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.universityCodes$ = this.store.pipe(select(selectUniversityCodeResult));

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
        this.store.dispatch(findPagedUniversityCodesAction({
            filter: this.searchForm.controls['filter'].value,
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedUniversityCodesAction({
            filter: '',
            limit: 100,
            page: 1
        }));
        this.searchForm.controls['filter'].setValue('');
    }

    loadUniversityCodes($event: any) {
        const limit = $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedUniversityCodesAction({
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
        //this.selected = null;
        this.show();
    }

    update(universityCode: UniversityCode) {
        this.selected = universityCode;
        this.show();
    }

    onSave(universityCode: UniversityCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save State Code',
            accept: () => {
                this.store.dispatch(saveUniversityCodeAction(universityCode));
            }
        });
    }

    onUpdate(universityCode: UniversityCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update State Code',
            accept: () => {
                this.store.dispatch(updateUniversityCodeAction(universityCode));
            }
        });
    }

    onDelete(universityCode: UniversityCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete State Code',
            accept: () => {
                this.store.dispatch(removeUniversityCodeAction(universityCode));
            }
        });
    }

    view(universityCode: UniversityCode) {
        this.router.navigate(['/data-management/university-codes', universityCode.code]);
    }

    protected readonly LIMIT = LIMIT;
}
