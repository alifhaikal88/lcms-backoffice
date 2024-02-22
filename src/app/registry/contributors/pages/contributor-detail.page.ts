import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Contributor} from '@app/shared/models/contributor.model';
import {selectContributor, selectContributorAccounts,} from '@app/registry/contributors/state/contributor.selector';
import {
    findContributorAccountsAction,
    findContributorByUuidAction,
    updateContributorAction
} from '@app/registry/contributors/state/contributor.action';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';
import {ContributorAccount} from "@app/shared/models/contributor-account.model";

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-detail-page',
    templateUrl: './contributor-detail.page.html',
})
export class ContributorDetailPage implements OnInit, OnDestroy {
    contributor$: Observable<Contributor>;
    contributor!: Contributor;
    contributorAccounts$: Observable<ContributorAccount[]>;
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
            filter(contributor => contributor.id != null))
            .subscribe(contributor => {
                this.contributor = contributor;
                this.store.dispatch(findContributorAccountsAction(contributor));

                // meny=u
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
        this.router.navigate(['registry/contributor-accounts/', account.uuid]);
    }

    back() {
        this.router.navigate(['registry/contributors']);
    }

    ngOnDestroy(): void {
    }

}
