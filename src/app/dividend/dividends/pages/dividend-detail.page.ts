import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Dividend} from '@app/shared/models/dividend.model';
import {selectDividend,} from '@app/dividend/dividends/store/dividend.selector';
import {updateDividendAction} from '@app/dividend/dividends/store/dividend.action';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';

@UntilDestroy()
@Component({
    selector: 'lcms-dividend-detail-page',
    templateUrl: './dividend-detail.page.html',
})
export class DividendDetailPage implements OnInit, OnDestroy {
    dividend$: Observable<Dividend>;
    dividend!: Dividend;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.dividend$ = this.store.pipe(select(selectDividend));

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
                const uuid = params['uuid'];
                // this.store.dispatch(findDividendByUuidAction({uuid: uuid}));
            });

        this.dividend$.pipe(
            untilDestroyed(this),
            filter(dividend => dividend.id != null))
            .subscribe(dividend => {
                this.dividend = dividend;
                this.editorForm.patchValue({
                    ...this.dividend
                });
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    update() {
        const payload = {...this.dividend, ...this.editorForm.value};
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateDividendAction(payload));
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

    downloadOrder() {

    }

    back() {
        this.router.navigate(['deposit/dividends']);
    }

    ngOnDestroy(): void {
    }
}
