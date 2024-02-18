import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {
    selectContributionChannelResult
} from '@app/deposit/contribution-channels/state/contribution-channel.selector';
import {
    ContributionChannelProcessor,
    ContributionChannelProcessorResult
} from "@app/shared/models/contribution-channel-processor.model";
import {
    selectContributionChannelProcessorResult
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.selector";
import {
    draftContributionChannelProcessorAction,
    findPagedContributionChannelProcessorsAction
} from "@app/deposit/contribution-channel-processors/store/contribution-channel-processor.action";
import {ContributionChannelProcessorDrafter} from "@app/shared/models/contribution-channel-processor-drafter.model";
import {updateContributorJournalAction} from "@app/registry/contributor-journals/store/contributor-journal.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-processor-list-page',
    templateUrl: './contribution-channel-processor-list.page.html',
})
export class ContributionChannelProcessorListPage implements OnInit {
    contributionChannelProcessors$: Observable<ContributionChannelProcessorResult>;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;
    displayDrafterDialog: boolean = false;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contributionChannelProcessors$ = this.store.pipe(select(selectContributionChannelProcessorResult));

        this.searchForm = this.fb.group({
            keyword: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.menuItems = [
            {label: 'Remove', icon: 'pi pi-fw pi-ban', command: () => this.doSomething()},
            {label: 'Delete', icon: 'pi pi-fw pi-trash', command: () => this.doSomething()},
        ];
        this.store.dispatch(findPagedContributionChannelProcessorsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            page: 1
        }));
    }

    doSomething(): void {

    }

    loadContributionChannelProcessors($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedContributionChannelProcessorsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedContributionChannelProcessorsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedContributionChannelProcessorsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            page: 1
        }));
    }

    view(processor: ContributionChannelProcessor) {
        this.router.navigate(['/deposit/contribution-channel-processors', processor.uuid]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }

    showDrafterDialog(): void {
        this.displayDrafterDialog = true;
    }

    hideDrafterDialog() {
        this.displayDrafterDialog = false;
    }

    onDraft(drafter: ContributionChannelProcessorDrafter) {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            header: 'Confirm',
            icon: 'pi pi-exclamation-triangle',
            accept: () => {
                this.store.dispatch(draftContributionChannelProcessorAction(drafter));
            }
        });
    }
}
