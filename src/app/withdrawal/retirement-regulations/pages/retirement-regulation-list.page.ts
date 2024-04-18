import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup} from "@angular/forms";
import {
    findPagedRetirementRegulationsAction, removeRetirementRegulationAction,
    saveRetirementRegulationAction, updateRetirementRegulationAction
} from "@app/withdrawal/retirement-regulations/store/retirement-regulation.action";
import {RetirementRegulation, RetirementRegulationResult} from "@app/shared/models/retirement-regulation.model";
import {
    selectRetirementRegulationResult
} from "@app/withdrawal/retirement-regulations/store/retirement-regulation.selector";

@Component({
    selector: 'lcms-retirement-regulation-list-page',
    templateUrl: './retirement-regulation-list.page.html'
})
export class RetirementRegulationListPage implements OnInit {
    retirementRegulations$: Observable<RetirementRegulationResult>;
    selected: RetirementRegulation | null = null;
    display: boolean = false;
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.retirementRegulations$ = this.store.pipe(select(selectRetirementRegulationResult));

        this.searchForm = this.fb.group({
            filter: [''],
        });
    }

    ngOnInit(): void {
    }

    search() {
        this.store.dispatch(findPagedRetirementRegulationsAction({filter: this.searchForm.controls['filter'].value, page: 1}));
    }

    reset() {
        this.store.dispatch(findPagedRetirementRegulationsAction({filter: '', page: 1}));
        this.searchForm.controls['filter'].setValue('');
    }

    loadretirementRegulations($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const computedPage = (offset / limit) + 1;
        this.store.dispatch(findPagedRetirementRegulationsAction({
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

    update(retirementRegulation: RetirementRegulation) {
        this.selected = retirementRegulation;
        this.show();
    }

    onSave(retirementRegulation: RetirementRegulation): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Save Eligibility Code',
            accept: () => {
                this.store.dispatch(saveRetirementRegulationAction(retirementRegulation));
            }
        });
    }

    onUpdate(retirementRegulation: RetirementRegulation): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Update Eligibility Code',
            accept: () => {
                this.store.dispatch(updateRetirementRegulationAction(retirementRegulation));
            }
        });
    }

    onDelete(retirementRegulation: RetirementRegulation): void {
        this.confirmationService.confirm({
            message: 'Are you sure that you want to perform this action?',
            header: 'Delete Eligibility Code',
            accept: () => {
                this.store.dispatch(removeRetirementRegulationAction(retirementRegulation));
            }
        });
    }

    view(retirementRegulation: RetirementRegulation) {
        this.router.navigate(['/withdrawal/retirement-regulation', retirementRegulation.code]);
    }
}
