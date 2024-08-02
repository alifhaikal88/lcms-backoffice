import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {FormBuilder, FormGroup} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {
    findContributorAccountsAction,
    findContributorServiceByUuidAction,
    reviseContributorServiceServiceDeclarationAction,
    reviseContributorServiceHealthDeclarationAction,
} from "@app/registry/contributor-services/store/contributor-service.action";
import {
    selectContributorAccounts,
    selectContributorService,
} from "@app/registry/contributor-services/store/contributor-service.selector";
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {
    ContributorServiceServiceDeclarationReviser
} from "@app/shared/models/contributor-service-service-declaration-reviser.model";
import {
    ContributorServiceHealthDeclarationReviser
} from "@app/shared/models/contributor-service-health-declaration-reviser.model";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-service-detail-page',
    templateUrl: './contributor-service-detail.page.html',
})
export class ContributorServiceDetailPage implements OnInit, OnDestroy {
    contributorService$: Observable<ContributorService>;
    contributorService!: ContributorService;
    contributorAccounts$: Observable<ContributorAccount[]>; // todo: hi
    selectedYear: number = 2024; // todo: default using date-fns
    editorForm: FormGroup;
    displayAuditDialog = false;
    displayServiceDeclarationDialog = false;
    displayHealthDeclarationDialog = false;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contributorService$ = this.store.pipe(select(selectContributorService));
        this.contributorAccounts$ = this.store.pipe(select(selectContributorAccounts));
    }

    ngOnInit(): void {
        this.initializeActionMenu();
        this.initializePrintMenu();

        this.route.params.pipe(
            untilDestroyed(this))
            .subscribe((params) => {
                const uuid = params['uuid'];
                this.store.dispatch(findContributorServiceByUuidAction({uuid: uuid}));
            });

        this.contributorService$.pipe(
            untilDestroyed(this),
            filter(account => account.id != null))
            .subscribe(service => {
                this.contributorService = service;
                this.store.dispatch(findContributorAccountsAction(service));

                // menu
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    initializePrintMenu() {
        this.printMenuItems = [];
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'reviseServiceDeclaration',
                label: 'Revise ServiceDeclaration',
                command: (e) => this.showServiceDeclarationDialog()
            },
            {
                id: 'reviseHealthDeclaration',
                label: 'Revise HealthDeclaration',
                command: (e) => this.showHealthDeclarationDialog()
            },
            {
                id: 'viewAudit',
                label: 'View Audits',
                command: (e) => this.showAuditDialog()
            }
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

    viewAccount(account: ContributorAccount) {
        this.router.navigate(['registry/contributor-accounts/', account.uuid]);
    }

    showServiceDeclarationDialog() {
        this.displayServiceDeclarationDialog = true;
    }

    hideServiceDeclarationDialog() {
        this.displayServiceDeclarationDialog = false;
    }

    showHealthDeclarationDialog() {
        this.displayHealthDeclarationDialog = true;
    }

    hideHealthDeclarationDialog() {
        this.displayHealthDeclarationDialog = false;
    }

    showAuditDialog() {
        this.displayAuditDialog = true;
    }

    hideAuditDialog() {
        this.displayAuditDialog = false;
    }

    onReviseServiceDeclaration(reviser: ContributorServiceServiceDeclarationReviser) {
        this.store.dispatch(reviseContributorServiceServiceDeclarationAction({
            service: this.contributorService,
            reviser: reviser,
        }))
    }

    onReviseHealthDeclaration(reviser: ContributorServiceHealthDeclarationReviser) {
        this.store.dispatch(reviseContributorServiceHealthDeclarationAction({
            service: this.contributorService,
            reviser: reviser,
        }))
    }

    back() {
        this.router.navigate(['registry/contributor-services']);
    }

    ngOnDestroy(): void {
    }

}
