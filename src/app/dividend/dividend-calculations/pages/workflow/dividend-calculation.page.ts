import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {select, Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {DividendCalculation, DividendCalculationTaskSummary} from '@app/shared/models/dividend-calculation.model';
import {DividendService} from '@app/services/dividend.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {
    completeDividendCalculationTaskAction,
    removeDividendCalculationTaskAction,
    updateDividendCalculationAction,
} from '@app/dividend/dividend-calculations/store/dividend-calculation.action';
import {DividendCalculationOption} from "@app/shared/models/dividend-calculation-option.model";
import {
    selectDividendCalculation, selectDividendCalculationCandidateSummaries,
    selectDividendCalculationOptions
} from "@app/dividend/dividend-calculations/store/dividend-calculation.selector";
import {TaskRemover} from "@app/shared/models/task-remover.model";
import {DividendCalculationCandidate} from "@app/shared/models/dividend-calculation-candidate.model";
import {DividendCalculationCandidateSummary} from "@app/shared/models/dividend-calculation-candidate-summary.model";

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-calculation-page',
    template: ''
})
export class DividendCalculationPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() dividendCalculationTask!: DividendCalculationTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    dividendCalculation$!: Observable<DividendCalculation>;
    dividendCalculation: DividendCalculation | null;
    dividendCalculationCandidateSummaries$!: Observable<DividendCalculationCandidateSummary[]>;
    dividendCalculationOptions$!: Observable<DividendCalculationOption[]>;
    displayEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states: any[] = [];

    constructor(public confirmationService: ConfirmationService,
                public dividendService: DividendService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.dividendCalculation = null;
        this.dividendCalculation$ = this.store.pipe(select(selectDividendCalculation));
        this.dividendCalculationCandidateSummaries$ = this.store.pipe(select(selectDividendCalculationCandidateSummaries));
        this.dividendCalculationOptions$ = this.store.pipe(select(selectDividendCalculationOptions));
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(journal: DividendCalculation) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateDividendCalculationAction(journal));
            }
        });
    }

    showAboutDialog() {
        this.displayAboutDialog = true;
    }

    hideAboutDialog() {
        this.displayAboutDialog = false;
    }

    showRemoveDialog() {
        this.displayRemoveDialog = true;
    }

    hideRemoveDialog() {
        this.displayRemoveDialog = false;
    }

    showQueryDialog() {
        this.displayQueryDialog = true;
    }

    hideQueryDialog() {
        this.displayQueryDialog = false;
    }

    goBack() {
        this.location.back();
    }

    completeTask() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(completeDividendCalculationTaskAction({taskId: this.dividendCalculationTask.taskId}));
            }
        });
    }

    removeTask(val: TaskRemover) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(removeDividendCalculationTaskAction({
                    taskId: this.dividendCalculationTask.taskId,
                    body: val
                }));
            }
        });
    }

    back() {
        this.router.navigate(['dividend/dividend-calculations/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

