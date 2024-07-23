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
import {Partner} from '@app/shared/models/partner.model';
import {selectPartnerChoices} from "@app/payment/partners/store/partner.selector";
import {lookupPartnersAction} from "@app/payment/partners/store/partner.action";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => PartnerLookup),
    multi: true
};

@Component({
    selector: 'lcms-partner-lookup',
    templateUrl: './partner.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class PartnerLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly:boolean = false;
    @Output() onSelect: EventEmitter<Partner> = new EventEmitter<Partner>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    partners$: Observable<Partner[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl();
    partner: Partner | null = null;
    private onChange: (value: Partner) => void;

    constructor(private store: Store<any>) {
        this.partners$ = this.store.pipe(select(selectPartnerChoices));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(lookupPartnersAction({
            filter: this.filterCtl.value,
        }));
        this.store.dispatch(lookupPartnersAction({ filter: '' }));
        this.filterCtl.reset('');
    }

    writeValue(partner: Partner): void {
        if (partner === null) {
            this.partner = null;
            this.control.reset();
        }

        if (this.partner !== partner) {
            this.partner = partner;
            if (partner) {
                this.control.setValue(partner.identityNo + ' - ' + partner.name);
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

    doSelect(partner: Partner) {
        this.onSelect.emit(partner);
        this.writeValue(partner);
        if(this.onChange) {
            this.onChange(partner);
        }
        this.hideDialog();
    }

    showDialog = () => {
        this.visible = true;
        this.store.dispatch(lookupPartnersAction({ filter: this.filterCtl.value || '' }));
        setTimeout(() => this.focusOnInput(), 500);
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
        this.store.dispatch(lookupPartnersAction({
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
