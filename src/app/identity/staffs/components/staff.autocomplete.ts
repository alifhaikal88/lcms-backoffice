import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Staff} from '@app/shared/models/staff.model';
import {selectStaffs} from '@app/identity/staffs/state/staff.selector';
import {findStaffsAction} from '@app/identity/staffs/state/staff.action';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => StaffAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-staff-autocomplete',
    templateUrl: './staff.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class StaffAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string;
    @ViewChild(AutoComplete, {static: false}) autoComplete: AutoComplete;
    options: Staff[];
    option: Staff;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectStaffs))
            .subscribe((result: Staff[]) => {
                this.options = result;
            });
    }

    search(evt) {
        this.store.dispatch(findStaffsAction({filter: evt.query}));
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

    onChange(val) {
    }

    ngOnDestroy() {
    }
}
