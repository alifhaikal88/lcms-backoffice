import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectContributorAccounts} from '@app/registry/contributor-accounts/state/contributor-account.selector';
import {findContributorAccountsAction} from '@app/registry/contributor-accounts/state/contributor-account.action';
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
            select(selectContributorAccounts))
            .subscribe((ContributorAccounts: ContributorAccount[]) => {
                this.options = ContributorAccounts;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(findContributorAccountsAction({filter: evt.query}));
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
