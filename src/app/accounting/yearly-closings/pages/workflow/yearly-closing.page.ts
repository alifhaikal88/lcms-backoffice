import {AfterViewInit, ChangeDetectorRef, Component, Input, OnDestroy, OnInit} from '@angular/core';
import {Observable} from 'rxjs';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Location} from '@angular/common';
import {AppState} from '@app/core/core.state';
import {Store} from '@ngrx/store';
import {FormBuilder, FormGroup} from '@angular/forms';
import {Router} from '@angular/router';
import {YearlyClosing, YearlyClosingTaskSummary} from '@app/shared/models/yearly-closing.model';
import {AccountingService} from '@app/services/accounting.service';
import {UntilDestroy} from '@ngneat/until-destroy';
import {updateYearlyClosingAction,} from '@app/accounting/yearly-closings/store/yearly-closing.action';

@UntilDestroy()
@Component({
    selector: 'lcms-yearly-closing-page',
    template: ''
})
export class YearlyClosingPage implements OnInit, OnDestroy, AfterViewInit {
    @Input() yearlyClosingTask!: YearlyClosingTaskSummary;
    mainForm: FormGroup;
    totalAmount = 0;
    yearlyClosing$!: Observable<YearlyClosing>;
    yearlyClosing: YearlyClosing | null;
    // yearlyClosingTransactions$!: Observable<YearlyClosingTransaction[]>;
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
        this.yearlyClosing = null;
        // this.yearlyClosingTransactions$ = this.store.pipe(select(selectYearlyClosingTransactions));
    }

    ngOnInit() {
    }

    showEditorDialog() {
        this.displayEditorDialog = true;
    }

    hideEditorDialog() {
        this.displayEditorDialog = false;
    }


    onUpdate(journal: YearlyClosing) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateYearlyClosingAction(journal));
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
        this.router.navigate(['accounting/yearly-closings/inbox/assigned']);
    }

    ngAfterViewInit() {
    }

    ngOnDestroy() {
    }
}

