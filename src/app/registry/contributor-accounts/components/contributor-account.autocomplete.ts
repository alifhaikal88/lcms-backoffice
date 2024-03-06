import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {
    selectContributorAccountChoices,
} from '@app/registry/contributor-accounts/state/contributor-account.selector';
import {
    lookupContributorAccountsAction
} from '@app/registry/contributor-accounts/state/contributor-account.action';
import {ContributorAccount} from '@app/shared/models/contributor-account.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributorAccountAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-account-autocomplete',
    templateUrl: './contributor-account.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class ContributorAccountAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: ContributorAccount[] = [];
    option: ContributorAccount | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectContributorAccountChoices))
            .subscribe((choices: ContributorAccount[]) => {
                this.options = choices;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupContributorAccountsAction({filter: evt.query}));
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    writeValue(obj: any): void {
        if (obj && obj.accountNo && obj.contributor) {
            this.option = obj;
        } else {
            this.option = null; // or some default
        }
        this.onChange(obj);
    }

    onChange(val: any) {
    }

    ngOnDestroy() {
    }
}
