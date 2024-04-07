import {Component, forwardRef, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {NG_VALUE_ACCESSOR} from '@angular/forms';
import {select, Store} from '@ngrx/store';
import {AutoComplete, AutoCompleteCompleteEvent} from 'primeng/autocomplete';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {DashboardPage} from '@app/shared/models/dashboard-page.model';
import {
    selectDashboardPage,
    selectDashboardPageChoices
} from "@app/dashboard/dashboard-pages/store/dashboard-page.selector";
import {lookupDashboardPagesAction} from "@app/dashboard/dashboard-pages/store/dashboard-page.action";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => DashboardPageAutocomplete),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-dashboard-page-autocomplete',
    templateUrl: './dashboard-page.autocomplete.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})
export class DashboardPageAutocomplete implements OnInit, OnDestroy {

    @Input() hideFloatLabel = false;
    @Input() placeHolder: string = "";
    @Input() dropdown: boolean = true;
    @Input() readOnly: boolean = false;
    @ViewChild(AutoComplete, {static: false}) autoComplete!: AutoComplete;
    options: DashboardPage[] = [];
    option: DashboardPage | null = null;

    constructor(
        public store: Store<any>) {
    }

    ngOnInit() {
        this.store.pipe(
            untilDestroyed(this),
            select(selectDashboardPageChoices))
            .subscribe((dashboardPages: DashboardPage[]) => {
                this.options = dashboardPages;
            });
    }

    search(evt: AutoCompleteCompleteEvent) {
        this.store.dispatch(lookupDashboardPagesAction({filter: evt.query}));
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

    onChange(val:any) {
    }

    ngOnDestroy() {
    }
}
