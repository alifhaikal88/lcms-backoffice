import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {Contribution} from '@app/shared/models/contribution.model';
import {
    selectContribution,
} from '@app/receivable/contributions/state/contribution.selector';
import {
    updateContributionAction, findContributionByIdAction, findContributionByUuidAction
} from '@app/receivable/contributions/state/contribution.action';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {filter} from 'rxjs/operators';
import {ContextMenu} from 'primeng/contextmenu';

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-detail-page',
    templateUrl: './contribution-detail.page.html',
})
export class ContributionDetailPage implements OnInit, OnDestroy {
    contribution$: Observable<Contribution>;
    contribution!: Contribution;
    editorForm: FormGroup;
    actionMenuItems!: MenuItem[];
    printMenuItems!: MenuItem[];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contribution$ = this.store.pipe(select(selectContribution));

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
                this.store.dispatch(findContributionByUuidAction({uuid: uuid}));
            });

        this.contribution$.pipe(
            untilDestroyed(this),
            filter(contribution => contribution.id != null))
            .subscribe(contribution => {
                this.contribution = contribution;
                this.editorForm.patchValue({
                    ...this.contribution
                });
                this.initializeActionMenu();
                this.setupActionMenu();
            });
    }

    update() {
        const payload = {...this.contribution, ...this.editorForm.value};
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(updateContributionAction(payload));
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
        this.router.navigate(['receivable/contributions']);
    }

    ngOnDestroy(): void {
    }
}
