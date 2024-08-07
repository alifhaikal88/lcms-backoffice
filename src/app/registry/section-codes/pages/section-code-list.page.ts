import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {SectionCode, SectionCodeResult} from '@app/shared/models/section-code.model';
import {
    findPagedSectionCodesAction,
    removeSectionCodeAction,
    saveSectionCodeAction,
    updateSectionCodeAction
} from '@app/registry/section-codes/store/section-code.action';
import {selectSectionCodeResult} from '@app/registry/section-codes/store/section-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-section-list-page',
    templateUrl: './section-code-list.page.html'
})
export class SectionCodeListPage implements OnInit {
    sectionCodes$: Observable<SectionCodeResult>;
    selected: SectionCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.sectionCodes$ = this.store.pipe(select(selectSectionCodeResult));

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
        this.store.dispatch(findPagedSectionCodesAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedSectionCodesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadSectionCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedSectionCodesAction({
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

    update(sectionCode: SectionCode) {
        this.selected = sectionCode;
        this.show();
    }

    onSave(sectionCode: SectionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Section Code',
            accept: () => {
                this.store.dispatch(saveSectionCodeAction(sectionCode));
            }
        });
    }

    onUpdate(sectionCode: SectionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Section Code',
            accept: () => {
                this.store.dispatch(updateSectionCodeAction(sectionCode));
            }
        });
    }

    onDelete(sectionCode: SectionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Section Code',
            accept: () => {
                this.store.dispatch(removeSectionCodeAction(sectionCode));
            }
        });
    }

    view(sectionCode: SectionCode) {
        this.router.navigate(['/registry/section-code', sectionCode.code]);
    }
}
