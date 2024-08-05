import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {selectDepartments} from '@app/common/departments/store/department.selector';
import {findDepartmentsAction} from '@app/common/departments/store/department.action';
import {Department} from '@app/shared/models/department.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => DepartmentAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-department-autocomplete',
    templateUrl: './department.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class DepartmentAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @Input() dropdown: boolean = true;
    @Input() readOnly: boolean = false;
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: Department[] = [];
    option: Department | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectDepartments))
            .subscribe((departments: Department[]) => {
                this.options = departments;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(findDepartmentsAction({filter: evt.query}));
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
