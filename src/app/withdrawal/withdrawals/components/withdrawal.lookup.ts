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
import {Withdrawal} from '@app/shared/models/withdrawal.model';
import {selectWithdrawalChoices} from "@app/withdrawal/withdrawals/state/withdrawal.selector";
import {lookupWithdrawalsAction} from "@app/withdrawal/withdrawals/state/withdrawal.action";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => WithdrawalLookup),
    multi: true
};

@Component({
    selector: 'lcms-withdrawal-lookup',
    templateUrl: './withdrawal.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class WithdrawalLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly:boolean = false;
    @Output() onSelect: EventEmitter<Withdrawal> = new EventEmitter<Withdrawal>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    withdrawals$: Observable<Withdrawal[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl();
    withdrawal: Withdrawal | null = null;
    private onChange: (value: Withdrawal) => void;

    constructor(private store: Store<any>) {
        this.withdrawals$ = this.store.pipe(select(selectWithdrawalChoices));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(lookupWithdrawalsAction({
            filter: this.filterCtl.value,
        }));
        this.focusOnInput();
    }

    writeValue(withdrawal: Withdrawal): void {
        if (withdrawal === null) {
            this.withdrawal = null;
            this.control.reset();
        }

        if (this.withdrawal !== withdrawal) {
            this.withdrawal = withdrawal;
            if (withdrawal) {
                this.control.setValue(withdrawal.referenceNo + ' - ' + withdrawal.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        this.onChange = fn;
    }
    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(withdrawal: Withdrawal) {
        this.onSelect.emit(withdrawal);
        this.writeValue(withdrawal);
        if(this.onChange) {
            this.onChange(withdrawal);
        }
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
        this.store.dispatch(lookupWithdrawalsAction({
            filter: this.filterCtl.value,
        }));
        this.focusOnInput();
    }

    reset() {
        this.filterCtl.reset('');
        this.focusOnInput();
    }

    ngOnDestroy(): void {
        this.onSelect.unsubscribe();
    }

    private focusOnInput() {
    }
}
