import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {
    findPagedContributionChannelsAction
} from '@app/deposit/contribution-channels/store/contribution-channel.action';
import {ContributionChannel, ContributionChannelResult} from '@app/shared/models/contribution-channel.model';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {UntilDestroy} from '@ngneat/until-destroy';
import {ConfirmationService, MenuItem} from 'primeng/api';
import {selectContributionChannelResult} from '@app/deposit/contribution-channels/store/contribution-channel.selector';

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-list-page',
    templateUrl: './contribution-channel-list.page.html',
})
export class ContributionChannelListPage implements OnInit {
    contributionChannels$: Observable<ContributionChannelResult>;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contributionChannels$ = this.store.pipe(select(selectContributionChannelResult));

        this.searchForm = this.fb.group({
            keyword: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.menuItems = [
            {label: 'Remove', icon: 'pi pi-fw pi-ban', command: () => this.doSomething()},
            {label: 'Delete', icon: 'pi pi-fw pi-trash', command: () => this.doSomething()},
        ];
    }

    doSomething(): void {

    }

    loadContributionChannels($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedContributionChannelsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            limit: limit,
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedContributionChannelsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedContributionChannelsAction({
            filter: this.searchForm.controls['keyword'].value ? this.searchForm.controls['keyword'].value : '',
            limit: 100,
            page: 1
        }));
    }

    view(contribution: ContributionChannel) {
        this.router.navigate(['/deposit/contribution-channels', contribution.id]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
