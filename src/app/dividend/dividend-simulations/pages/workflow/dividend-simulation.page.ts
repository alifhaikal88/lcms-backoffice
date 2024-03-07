import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {DividendSimulation, DividendSimulationTaskSummary} from '@app/shared/models/dividend-simulation.model';
import {DividendService} from '@app/services/dividend.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {updateDividendSimulationAction,} from '@app/dividend/dividend-simulations/store/dividend-simulation.action';

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-simulation-page',
    template: ''
})
export class DividendSimulationPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() dividendSimulationTask!: DividendSimulationTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    dividendSimulation$!: Observable<DividendSimulation>;
    dividendSimulation: DividendSimulation | null;
    // dividendSimulationTransactions$!: Observable<DividendSimulationTransaction[]>;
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
        this.dividendSimulation = null;
        // this.dividendSimulationTransactions$ = this.store.pipe(select(selectDividendSimulationTransactions));
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(journal: DividendSimulation) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateDividendSimulationAction(journal));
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

    back() {
        this.router.navigate(['dividend/dividend-simulations/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

