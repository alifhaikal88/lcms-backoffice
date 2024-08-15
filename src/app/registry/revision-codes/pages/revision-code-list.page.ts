import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {RevisionCode, RevisionCodeResult} from '@app/shared/models/revision-code.model';
import {
    findPagedRevisionCodesAction,
    removeRevisionCodeAction,
    saveRevisionCodeAction,
    updateRevisionCodeAction
} from '@app/registry/revision-codes/store/revision-code.action';
import {selectRevisionCodeResult} from '@app/registry/revision-codes/store/revision-code.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-dormant-list-page',
    templateUrl: './revision-code-list.page.html'
})
export class RevisionCodeListPage implements OnInit {
    revisionCodes$: Observable<RevisionCodeResult>;
    selected: RevisionCode | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.revisionCodes$ = this.store.pipe(select(selectRevisionCodeResult));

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
        this.store.dispatch(findPagedRevisionCodesAction({filter: this.searchForm.controls['filter'].value, limit: 100, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedRevisionCodesAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadRevisionCodes($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedRevisionCodesAction({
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

    edit(revisionCode: RevisionCode) {
        this.selected = revisionCode;
        this.show();
    }

    onSave(revisionCode: RevisionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Dormant Code',
            accept: () => {
                this.store.dispatch(saveRevisionCodeAction(revisionCode));
            }
        });
    }

    onUpdate(revisionCode: RevisionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Dormant Code',
            accept: () => {
                this.store.dispatch(updateRevisionCodeAction(revisionCode));
            }
        });
    }

    onDelete(revisionCode: RevisionCode): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Dormant Code',
            accept: () => {
                this.store.dispatch(removeRevisionCodeAction(revisionCode));
            }
        });
    }

    view(revisionCode: RevisionCode) {
        this.router.navigate(['/registry/revision-code', revisionCode.code]);
    }

    protected readonly LIMIT = LIMIT;
}
