import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {UniversityCode, UniversityCodeResult} from '@app/shared/models/university-code.model';
import {
    findPagedUniversityCodesAction,
    removeUniversityCodeAction,
    saveUniversityCodeAction,
    updateUniversityCodeAction
} from '@app/withdrawal/university-codes/store/university-code.action';
import {selectUniversityCodeResult} from '@app/withdrawal/university-codes/store/university-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {downloadPdfReportAction} from "@app/report/store/report.action";

@Component({
    selector: 'lcms-university-list-page',
    templateUrl: './university-code-list.page.html'
})
export class UniversityCodeListPage implements OnInit {
    universityCodes$: Observable<UniversityCodeResult>;
    selected: UniversityCode | null = null;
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
    }

    search() {
        this.store.dispatch(findPagedUniversityCodesAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedUniversityCodesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadUniversityCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedUniversityCodesAction({
            filter: this.searchForm.controls['filter'].value,
            limit:100, page: computedPage,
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

    update(universityCode: UniversityCode) {
        this.selected = universityCode;
        this.show();
    }

    onSave(universityCode: UniversityCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save University Code',
            accept: () => {
                this.store.dispatch(saveUniversityCodeAction(universityCode));
            }
        });
    }

    onUpdate(universityCode: UniversityCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update University Code',
            accept: () => {
                this.store.dispatch(updateUniversityCodeAction(universityCode));
            }
        });
    }

    onDelete(universityCode: UniversityCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete University Code',
            accept: () => {
                this.store.dispatch(removeUniversityCodeAction(universityCode));
            }
        });
    }

    print(){
        let params:any;
        this.store.dispatch(downloadPdfReportAction({
            reportName: 'wdl_0004',
            params: params
        }));
    }
    view(universityCode: UniversityCode) {
        this.router.navigate(['/common/university-code', universityCode.code]);
    }
}
