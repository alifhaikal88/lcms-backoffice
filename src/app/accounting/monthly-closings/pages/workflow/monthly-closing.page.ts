import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {MonthlyClosing, MonthlyClosingTaskSummary} from '@app/shared/models/monthly-closing.model';
import {AccountingService} from '@app/services/accounting.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {updateMonthlyClosingAction,} from '@app/accounting/monthly-closings/store/monthly-closing.action';

@UntilDestroy()
@Component({
    selector: 'lcms-monthly-closing-page',
    template: ''
})
export class MonthlyClosingPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() monthlyClosingTask!: MonthlyClosingTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    monthlyClosing$!: Observable<MonthlyClosing>;
    monthlyClosing: MonthlyClosing | null;
    // monthlyClosingTransactions$!: Observable<MonthlyClosingTransaction[]>;
    displayEditorDialog = false;
    displayAboutDialog = false;
    displayRemoveDialog = false;
    displayQueryDialog = false;
    actionMenuItems: MenuItem[] = [];
    printMenuItems: MenuItem[] = [];
    states: any[] = [];

    constructor(public confirmationService: ConfirmationService,
                public accountingService: AccountingService,
                public fb: FormBuilder,
                public store: Store<AppState>,
                public cdr: ChangeDetectorRef,
                public location: Location,
                public router: Router) {
        this.monthlyClosing = null;
        // this.monthlyClosingTransactions$ = this.store.pipe(select(selectMonthlyClosingTransactions));
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(journal: MonthlyClosing) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateMonthlyClosingAction(journal));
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
        this.router.navigate(['accounting/monthly-closings/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

