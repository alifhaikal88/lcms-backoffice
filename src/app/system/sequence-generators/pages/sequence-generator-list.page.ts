import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {
    findPagedSequenceGeneratorsAction,
    removeSequenceGeneratorAction,
    saveSequenceGeneratorAction,
    updateSequenceGeneratorAction
} from '@app/system/sequence-generators/store/sequence-generator.action';
import {selectSequenceGeneratorResult} from '@app/system/sequence-generators/store/sequence-generator.selector';
import {SequenceGenerator, SequenceGeneratorResult} from '@app/shared/models/sequence-generator.model';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";

@Component({
    selector: 'lcms-state-list-page',
    templateUrl: './sequence-generator-list.page.html'
})
export class SequenceGeneratorListPage implements OnInit {
    sequenceGenerators$: Observable<SequenceGeneratorResult>;
    selected!: SequenceGenerator;
    display: boolean = false;
    searchForm: FormGroup;
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.sequenceGenerators$ = this.store.pipe(select(selectSequenceGeneratorResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
        this.search();
    }

    search() {
        this.store.dispatch(findPagedSequenceGeneratorsAction({filter: this.searchForm.controls['filter'].value,
            limit:100,
            page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedSequenceGeneratorsAction({filter: '', limit: 100, page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadSequenceGenerators($event: any) {
        this.limit = $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / this.limit) + 1;
        this.store.dispatch(findPagedSequenceGeneratorsAction({
            filter: '',
            limit: 100,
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

    update(sequenceGenerator: SequenceGenerator) {
        this.selected = sequenceGenerator;
        this.show();
    }

    onSave(sequenceGenerator: SequenceGenerator): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Sequence Generator',
            accept: () => {
                this.store.dispatch(saveSequenceGeneratorAction(sequenceGenerator));
            }
        });
    }

    onUpdate(sequenceGenerator: SequenceGenerator): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Sequence Generator',
            accept: () => {
                this.store.dispatch(updateSequenceGeneratorAction(sequenceGenerator));
            }
        });
    }

    onDelete(sequenceGenerator: SequenceGenerator): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Sequence Generator',
            accept: () => {
                this.store.dispatch(removeSequenceGeneratorAction(sequenceGenerator));
            }
        });
    }

    view(sequenceGenerator: SequenceGenerator) {
        this.router.navigate(['/data-management/sequence-generators', sequenceGenerator.code]);
    }
}
