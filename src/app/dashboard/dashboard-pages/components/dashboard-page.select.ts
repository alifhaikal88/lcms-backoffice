import { Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { DashboardPage } from "@app/shared/models/dashboard-page.model";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { select, Store } from "@ngrx/store";
import { selectDashboardPageChoices } from "@app/dashboard/dashboard-pages/store/dashboard-page.selector";
import { lookupDashboardPagesAction } from "@app/dashboard/dashboard-pages/store/dashboard-page.action";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => DashboardPageSelect),
    multi: true
};

@UntilDestroy()
@Component({
    selector: 'lcms-dashboard-page-select',
    templateUrl: './dashboard-page.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class DashboardPageSelect implements ControlValueAccessor, OnInit, OnDestroy {
    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<DashboardPage> = new EventEmitter<DashboardPage>();
    options: any[] = [];
    option: DashboardPage | null = null;

    constructor(public store: Store<any>) {}

    ngOnInit(): void {
        this.store.dispatch(lookupDashboardPagesAction({ filter: '' }));
        this.store.pipe(
            untilDestroyed(this),
            select(selectDashboardPageChoices)
        ).subscribe((pages: DashboardPage[]) => {
            this.options = pages.map(page => ({
                value: page,
                label: page.description
            }));
        });
    }

    private onChange(val: any) {}

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn: any): void {}

    setDisabledState(isDisabled: boolean): void {}

    writeValue(obj: any): void {
        this.option = obj;
        this.onChange(this.option);
        if (this.option) {
            this.onSelect.emit(this.option);
        }
    }

    ngOnDestroy(): void {}
}

