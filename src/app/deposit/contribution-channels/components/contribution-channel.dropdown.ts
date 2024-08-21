import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {ContributionChannel} from "@app/shared/models/contribution-channel.model";
import {lookupContributionChannelsAction} from "@app/deposit/contribution-channels/store/contribution-channel.action";
import {selectContributionChannelChoices} from "@app/deposit/contribution-channels/store/contribution-channel.selector";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributionChannelDropdown),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-dropdown',
    templateUrl: './contribution-channel.dropdown.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class ContributionChannelDropdown implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: ContributionChannel[] = [];
    option: ContributionChannel | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.dispatch(lookupContributionChannelsAction({filter: ''})); // Fetch all data initially
        this.store.pipe(
            untilDestroyed(this),
            select(selectContributionChannelChoices))
            .subscribe((choices: ContributionChannel[]) => {
                this.options = choices;
            });
    }

    search(event: any) {
        this.store.dispatch(lookupContributionChannelsAction({filter: event.query}));
    }


    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    writeValue(obj: any): void {
        this.option = obj;
        this.onChange(obj);
    }

    onChange(val: any) {
    }

    ngOnDestroy() {
    }
}
