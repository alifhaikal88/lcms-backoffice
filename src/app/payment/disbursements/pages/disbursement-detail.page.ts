import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';
import {Disbursement} from "@app/shared/models/disbursement.model";
import {selectDisbursement, selectDisbursementItems} from "@app/payment/disbursements/store/disbursement.selector";
import {
    findDisbursementByUuidAction,
    findDisbursementItemsAction,
    processDisbursementAction
} from "@app/payment/disbursements/store/disbursement.action";
import {DisbursementItem} from "@app/shared/models/disbursement-item.model";

@UntilDestroy()
@Component({
    selector: 'lcms-disbursement-detail-page',
    templateUrl: './disbursement-detail.page.html',
})
export class DisbursementDetailPage implements OnInit, OnDestroy {
    disbursement$: Observable<Disbursement>;
    disbursement!: Disbursement;
    disbursementItems$: Observable<DisbursementItem[]>;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.disbursement$ = this.store.pipe(select(selectDisbursement));
        this.disbursementItems$ = this.store.pipe(select(selectDisbursementItems));

        this.editorForm = this.fb.group({
            disbursementNo: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.initializeActionMenu();
        this.initializePrintMenu();

        this.route.params.pipe(
            untilDestroyed(this))
            .subscribe((params) => {
                const uuid = params['uuid'];
                this.store.dispatch(findDisbursementByUuidAction({uuid: uuid}));
            });

        this.disbursement$.pipe(
            untilDestroyed(this),
            filter(disbursement => disbursement.id != null))
            .subscribe(disbursement => {
                this.disbursement = disbursement;
                this.store.dispatch(findDisbursementItemsAction(this.disbursement));
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    update() {
        const payload = {...this.disbursement, ...this.editorForm.value};
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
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

    goBack() {
        this.router.navigate(['payment/disbursements']);
    }

    cancel() {

    }

    process() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(processDisbursementAction(this.disbursement));
            }
        });

    }

    ngOnDestroy(): void {
    }
}
