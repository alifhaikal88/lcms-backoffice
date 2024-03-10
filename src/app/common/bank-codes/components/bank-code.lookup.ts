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
import {findPagedBankCodesAction, lookupBankCodesAction} from '@app/common/bank-codes/state/bank-code.action';
import {BankCode} from '@app/shared/models/bank-code.model';
import {selectBankCodeChoices} from "@app/common/bank-codes/state/bank-code.selector";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => BankCodeLookup),
    multi: true
};

@Component({
    selector: 'lcms-bank-code-lookup',
    templateUrl: './bank-code.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class BankCodeLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly:boolean = false;
    @Output() select: EventEmitter<BankCode> = new EventEmitter<BankCode>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    bankCodes$: Observable<BankCode[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl();
    bankCode: BankCode | null = null;
    cols: any[] = [
        {field: 'code', header: 'Code', style: {width: '40%'}},
        {field: 'description', header: 'Description', style: {width: '40%'}},
        {field: 'action', header: '', style: {width: '4em', 'text-align': 'center'}}
    ];

    constructor(private store: Store<any>) {
        this.bankCodes$ = this.store.pipe(select(selectBankCodeChoices));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(lookupBankCodesAction({
            filter: this.filterCtl.value,
        }));
        this.focusOnInput();
    }

    writeValue(bankCode: BankCode): void {
        if (bankCode === null) {
            this.bankCode = null;
            this.control.reset();
        }

        if (this.bankCode !== bankCode) {
            this.bankCode = bankCode;
            // this.onChange(bankCode);
            if (bankCode) {
                this.control.setValue(bankCode.code + ' - ' + bankCode.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        // this.onChange = (val: BankCode) => {};
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(bankCode: BankCode) {
        this.select.emit(bankCode);
        this.writeValue(bankCode);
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
        this.store.dispatch(findPagedBankCodesAction({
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
        this.store.dispatch(findPagedBankCodesAction({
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
