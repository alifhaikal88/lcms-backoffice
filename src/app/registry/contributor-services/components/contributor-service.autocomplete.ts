import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectContributorServiceChoices,} from '@app/registry/contributor-services/store/contributor-service.selector';
import {lookupContributorServicesAction} from '@app/registry/contributor-services/store/contributor-service.action';
import {ContributorService} from '@app/shared/models/contributor-service.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributorServiceAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-contributor-service-autocomplete',
    templateUrl: './contributor-service.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class ContributorServiceAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: ContributorService[] = [];
    option: ContributorService | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectContributorServiceChoices))
            .subscribe((choices: ContributorService[]) => {
                this.options = choices;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupContributorServicesAction({filter: evt.query}));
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
