import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Contributor} from '@app/shared/models/contributor.model';
import {
    selectContributions,
    selectContributor,
    selectContributorAccounts,
    selectContributorBeneficiaries,
    selectContributorServices,
} from '@app/registry/contributors/store/contributor.selector';
import {
    findContributionsAction,
    findContributorAccountsAction,
    findContributorBeneficiariesAction,
    findContributorByUuidAction,
    findContributorServicesAction, reviseContributorAction,
    updateContributorAction
} from '@app/registry/contributors/store/contributor.action';
import {FormBuilder, FormGroup} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {Contribution} from "@app/shared/models/contribution.model";
import {ContributorBeneficiary} from "@app/shared/models/contributor-beneficiary.model";
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {selectContributorService} from "@app/registry/contributor-services/store/contributor-service.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-detail-page',
    templateUrl: './contributor-detail.page.html',
})
export class ContributorDetailPage implements OnInit, OnDestroy {
    contributorService$: Observable<ContributorService>;
    contributor$: Observable<Contributor>;
    contributor!: Contributor;
    contributorAccounts$: Observable<ContributorAccount[]>;
    contributorServices$: Observable<ContributorService[]>;
    contributorBeneficiaries$: Observable<ContributorBeneficiary[]>;
    contributions$: Observable<Contribution[]>;
    displayAuditDialog = false;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contributor$ = this.store.pipe(select(selectContributor));
        this.contributorAccounts$ = this.store.pipe(select(selectContributorAccounts));
        this.contributorService$ = this.store.pipe(select(selectContributorService));
        this.contributorServices$ = this.store.pipe(select(selectContributorServices));
        this.contributorBeneficiaries$ = this.store.pipe(select(selectContributorBeneficiaries));
        this.contributions$ = this.store.pipe(select(selectContributions));
    }

    ngOnInit(): void {
        this.initializeActionMenu();
        this.initializePrintMenu();

        this.route.params.pipe(
            untilDestroyed(this))
            .subscribe((params) => {
                const uuid = params['uuid'];
                this.store.dispatch(findContributorByUuidAction({uuid: uuid}));
            });

        this.contributor$.pipe(
            untilDestroyed(this),
            filter(contributor => contributor.id != null && contributor.id != 0))
            .subscribe(contributor => {
                console.log(contributor);
                this.contributor = contributor;
                this.store.dispatch(findContributorAccountsAction(contributor));
                this.store.dispatch(findContributorServicesAction(contributor));
                this.store.dispatch(findContributorBeneficiariesAction(contributor));
                this.store.dispatch(findContributionsAction(contributor));

                // menu
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    update() {
        const payload = {...this.contributor, ...this.editorForm.value};
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributorAction(payload));
            }
        });
    }

    initializePrintMenu() {
        this.printMenuItems = [];
    }

    initializeActionMenu() {
        this.actionMenuItems = [
            {
                id: 'viewAudit',
                label: 'View Audits',
                command: (e) => this.showAuditDialog()
            },
            {
                id: 'revise',
                label: 'Fake Revise',
                command: (e) => this.revise()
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

    viewService(service: ContributorService) {
        this.router.navigate(['registry/contributor-services/', service.uuid]);
    }

    viewAccount(account: ContributorAccount) {
        this.router.navigate(['registry/contributor-accounts/', account.uuid]);
    }

    showAuditDialog() {
        this.displayAuditDialog = true;
    }

    hideAuditDialog() {
        this.displayAuditDialog = false;
    }

    revise(){
        this.store.dispatch(reviseContributorAction(this.contributor));
    }

    back() {
        this.router.navigate(['registry/contributors']);
    }

    ngOnDestroy(): void {
    }

}
