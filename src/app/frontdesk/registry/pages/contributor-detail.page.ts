import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Contributor} from '@app/shared/models/contributor.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";
import {ContributorAudit} from "@app/shared/models/contributor-audit.model";
import {
    selectContributor,
    selectContributorAccounts,
    selectContributorServices
} from "@app/frontdesk/registry/store/registry.selector";
import {
    findContributorByUuidAction,
    findContributorServicesAction
} from "@app/frontdesk/registry/store/registry.action";
import {
    findContributorAccountsAction,
    findContributorAuditsAction
} from "@app/registry/contributors/store/contributor.action";
import {ContributorService} from "@app/shared/models/contributor-service.model";
import {selectContributorAudits} from "@app/registry/contributors/store/contributor.selector";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-detail-page',
    templateUrl: './contributor-detail.page.html',
})
export class ContributorDetailPage implements OnInit, OnDestroy {
    contributor$: Observable<Contributor>;
    contributor!: Contributor;
    contributorService$: Observable<ContributorService[]>;
    contributorAccounts$: Observable<ContributorAccount[]>;
    contributorAudits$: Observable<ContributorAudit[]>;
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
        this.contributorService$ = this.store.pipe(select(selectContributorServices));
        this.contributorAccounts$ = this.store.pipe(select(selectContributorAccounts));
        this.contributorAudits$ = this.store.pipe(select(selectContributorAudits));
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
                this.store.dispatch(findContributorByUuidAction({uuid: uuid}));
            });

        this.contributor$.pipe(
            untilDestroyed(this),
            filter(contributor => contributor.uuid != ""))
            .subscribe(contributor => {
                this.contributor = contributor;
                this.store.dispatch(findContributorServicesAction(contributor));
                this.store.dispatch(findContributorAccountsAction(contributor));
                this.store.dispatch(findContributorAuditsAction(contributor));

                // meny=u
                this.initializeActionMenu();
                this.setupActionMenu();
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

    viewAccount(account: ContributorAccount) {
        this.router.navigate(['frontdesk/contributor-accounts/', account.uuid]);
    }

    back() {
        this.router.navigate(['frontdesk/contributors']);
    }

    ngOnDestroy(): void {
    }
}
