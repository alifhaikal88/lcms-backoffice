import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Partner} from '@app/shared/models/partner.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';
import {selectPartner} from "@app/payment/partners/store/partner.selector";
import {findPartnerByUuidAction, updatePartnerAction} from "@app/payment/partners/store/partner.action";

@UntilDestroy()
@Component({
    selector: 'lcms-partner-detail-page',
    templateUrl: './partner-detail.page.html',
})
export class PartnerDetailPage implements OnInit, OnDestroy {
    partner$: Observable<Partner>;
    partner!: Partner;
    editorForm: FormGroup;
    displayStatementDialog = false;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.partner$ = this.store.pipe(select(selectPartner));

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
                this.store.dispatch(findPartnerByUuidAction({uuid: uuid}));
            });

        this.partner$.pipe(
            untilDestroyed(this),
            filter(partner => partner.uuid != null))
            .subscribe(partner => {
                this.partner = partner;

                // meny=u
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    update() {
        const payload = {...this.partner, ...this.editorForm.value};
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updatePartnerAction(payload));
            }
        });
    }

    initializePrintMenu() {
        this.printMenuItems = [];
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'viewStatement',
                label: 'View Statement',
                command: (e) => this.showStatementDialog()
            },

        ];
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

    showStatementDialog() {
        this.displayStatementDialog = true;
    }

    hideStatementDialog() {
        this.displayStatementDialog = false;
    }

    back() {
        this.router.navigate(['registry/partners']);
    }

    ngOnDestroy(): void {
    }

}
