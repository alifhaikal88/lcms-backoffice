import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {LIMIT} from '@app/app.constants';
import {Router} from '@angular/router';
import {
    findPagedContributionChannelsAction, saveContributionChannelAction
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
    selected: ContributionChannel | null = null;
    display: boolean = false;
    menuItems: MenuItem[] = [];
    searchForm: FormGroup;

    constructor(
        private store: Store<any>,
        public router: Router,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService) {
        this.contributionChannels$ = this.store.pipe(select(selectContributionChannelResult));

        this.searchForm = this.fb.group({
            filter: [null, Validators.required],
        });
    }

    ngOnInit(): void {
        this.menuItems = [];
    }

    loadContributionChannels($event: any) {
        const limit = LIMIT;
        const offset = +$event.first;
        const currentPage = (offset / limit) + 1;

        this.store.dispatch(findPagedContributionChannelsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: limit,
            page: currentPage
        }));
    }

    search() {
        this.store.dispatch(findPagedContributionChannelsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: 100,
            page: 1
        }));
    }

    reset() {
        this.store.dispatch(findPagedContributionChannelsAction({
            filter: this.searchForm.controls['filter'].value ? this.searchForm.controls['filter'].value : '',
            limit: 100,
            page: 1
        }));
    }

    show() {
        this.display = true;
    }

    hide() {
        this.display = true;
    }

    add() {
        this.selected = null;
        this.show();
    }

    edit(channel: ContributionChannel) {
        this.selected = channel;
        this.show();
    }

    onSave(channel: ContributionChannel) {
        this.store.dispatch(saveContributionChannelAction(channel));
    }

    onHide(hide: boolean) {
        this.display = hide;
    }

    view(contribution: ContributionChannel) {
        this.router.navigate(['/deposit/contribution-channels', contribution.id]);
    }

    onGlobalFilter(event: Event) {
        var filter = (event.target as HTMLInputElement).value;
    }
}
