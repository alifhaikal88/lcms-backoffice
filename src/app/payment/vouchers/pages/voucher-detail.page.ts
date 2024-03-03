import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';
import {Voucher} from "@app/shared/models/voucher.model";
import {selectVoucher} from "@app/payment/vouchers/store/voucher.selector";
import {findVoucherByUuidAction} from "@app/payment/vouchers/store/voucher.action";

@UntilDestroy()
@Component({
    selector: 'lcms-voucher-detail-page',
    templateUrl: './voucher-detail.page.html',
})
export class VoucherDetailPage implements OnInit, OnDestroy {
    voucher$: Observable<Voucher>;
    voucher!: Voucher;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.voucher$ = this.store.pipe(select(selectVoucher));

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
                this.store.dispatch(findVoucherByUuidAction({uuid: uuid}));
            });

        this.voucher$.pipe(
            untilDestroyed(this),
            filter(voucher => voucher.id != null))
            .subscribe(voucher => {
                this.voucher = voucher;
                // todo: transaction
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    update() {
        const payload = {...this.voucher, ...this.editorForm.value};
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

    back() {
        this.router.navigate(['payment/vouchers']);
    }

    ngOnDestroy(): void {
    }
}
