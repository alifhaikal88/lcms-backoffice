import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {BusinessYear} from "@app/shared/models/business-year.model";
import {BusinessMonth} from "@app/shared/models/business-month.model";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {selectBusinessMonths, selectBusinessYear} from "@app/common/business-years/state/business-year.selector";
import {
    findBusinessMonthsAction,
    findBusinessYearByCodeAction,
    updateBusinessYearAction
} from "@app/common/business-years/state/business-year.action";
import {filter} from "rxjs/operators";
import {ContextMenu} from "primeng/contextmenu";

@UntilDestroy()
@Component({
    selector: 'lcms-business-year-detail-page',
    templateUrl: './business-year-detail.page.html',
})
export class BusinessYearDetailPage implements OnInit, OnDestroy {
    businessYear$: Observable<BusinessYear>;
    businessYear!: BusinessYear;
    businessMonths$: Observable<BusinessMonth[]>;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.businessYear$ = this.store.pipe(select(selectBusinessYear));
        this.businessMonths$ = this.store.pipe(select(selectBusinessMonths));

        this.editorForm = this.fb.group({
            voucherNo: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.initializeActionMenu();
        this.initializePrintMenu();

        this.route.params.pipe(
            untilDestroyed(this))
            .subscribe((params) => {
                const code = params['code'];
                this.store.dispatch(findBusinessYearByCodeAction({code: code}));
            });

        this.businessYear$.pipe(
            untilDestroyed(this),
            filter(businessYear => businessYear.id != null))
            .subscribe(businessYear => {
                this.businessYear = businessYear;
                this.store.dispatch(findBusinessMonthsAction(businessYear));

                // meny=u
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    update() {
        const payload = {...this.businessYear, ...this.editorForm.value};
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateBusinessYearAction(payload));
            }
        });
    }

    initializePrintMenu() {
        this.printMenuItems = [];
    }

    initializeActionMenu() {
        this.actionMenuItems = [];
    }

    setupActionMenu() {
    }

    onShowMenu(event: MouseEvent, contextMenu: ContextMenu): void {
        event.stopPropagation();
        event.preventDefault();
        if (contextMenu?.model?.length !== 0) {
            contextMenu.show(event);
        }
    }

    viewAccount(month: BusinessMonth) {
        this.router.navigate(['common/business-months/', month.code]);
    }

    back() {
        this.router.navigate(['common/business-years']);
    }

    ngOnDestroy(): void {
    }

}
