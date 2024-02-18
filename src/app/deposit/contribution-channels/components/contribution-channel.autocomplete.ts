import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {ContributionChannel} from "@app/shared/models/contribution-channel.model";
import {selectContributionChannelChoices} from "@app/deposit/contribution-channels/state/contribution-channel.selector";
import {lookupContributionChannelsAction} from "@app/deposit/contribution-channels/state/contribution-channel.action";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributionChannelAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-channel-autocomplete',
    templateUrl: './contribution-channel.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class ContributionChannelAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: ContributionChannel[] = [];
    option: ContributionChannel | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectContributionChannelChoices))
            .subscribe((codes: ContributionChannel[]) => {
                this.options = codes;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupContributionChannelsAction({filter: evt.query}));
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
