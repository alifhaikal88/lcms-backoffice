import {
    Component,
    ElementRef,
    EventEmitter,
    forwardRef,
    Input,
    OnChanges,
    OnDestroy,
    OnInit,
    Output,
    SimpleChanges,
    ViewChild,
} from '@angular/core';
import {ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR} from '@angular/forms';
import {Dialog} from 'primeng/dialog';
import {Observable} from 'rxjs';
import {select, Store} from '@ngrx/store';
import {selectCountryCodes} from '@app/common/country-codes/state/country-code.selector';
import {findPagedCountryCodesAction} from '@app/common/country-codes/state/country-code.action';
import {CountryCode} from '@app/shared/models/country-code.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => CountryCodeLookup),
    multi: true
};

@Component({
    selector: 'lcms-country-code-lookup',
    templateUrl: './country-code.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class CountryCodeLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly:boolean = false;
    @Output() select: EventEmitter<CountryCode> = new EventEmitter<CountryCode>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    countryCodes$: Observable<CountryCode[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl();
    countryCode: CountryCode | null = null;
    cols: any[] = [
        {field: 'code', header: 'Code', style: {width: '40%'}},
        {field: 'description', header: 'Description', style: {width: '40%'}},
        {field: 'action', header: '', style: {width: '4em', 'text-align': 'center'}}
    ];

    constructor(private store: Store<any>) {
        this.countryCodes$ = this.store.pipe(select(selectCountryCodes));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(findPagedCountryCodesAction({
            filter: this.filterCtl.value,
            page: 1,
        }));
        this.focusOnInput();
    }

    writeValue(countryCode: CountryCode): void {
        if (countryCode === null) {
            this.countryCode = null;
            this.control.reset();
        }

        if (this.countryCode !== countryCode) {
            this.countryCode = countryCode;
            // this.onChange(countryCode);
            if (countryCode) {
                this.control.setValue(countryCode.code + ' - ' + countryCode.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        // this.onChange = (val: CountryCode) => {};
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(countryCode: CountryCode) {
        this.select.emit(countryCode);
        this.writeValue(countryCode);
        this.hideDialog();
    }

    showDialog = () => {
        this.visible = true;
    }

    hideDialog = () => {
        this.visible = false;
    }

    onShowDialog() {
        setTimeout(() => {
            this.focusOnInput();
        }, 500);
    }

    search() {
        this.store.dispatch(findPagedCountryCodesAction({
            filter: this.filterCtl.value,
            page: 1,
        }));
        this.focusOnInput();
    }

    reset() {
        this.filterCtl.reset('');
        this.focusOnInput();
    }

    loadData($event: any) {
        const limit = 10;
        const offset = +$event.first;
        const page = (offset / limit) + 1;
        this.store.dispatch(findPagedCountryCodesAction({
            filter: this.filterCtl.value,
            page,
        }));
    }

    ngOnDestroy(): void {
        this.select.unsubscribe();
    }

    private focusOnInput() {
        this.filterEl.nativeElement.focus();
    }
}
