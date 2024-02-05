import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectContributionCodes} from '@app/registry/contribution-codes/state/contribution-code.selector';
import {findContributionCodesAction} from '@app/registry/contribution-codes/state/contribution-code.action';
import {ContributionCode} from '@app/shared/models/contribution-code.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributionCodeAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-code-autocomplete',
    templateUrl: './contribution-code.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class ContributionCodeAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: ContributionCode[] = [];
    option: ContributionCode | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectContributionCodes))
            .subscribe((ContributionCodes: ContributionCode[]) => {
                this.options = ContributionCodes;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(findContributionCodesAction({filter: evt.query}));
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
