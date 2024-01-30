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
import {selectSequenceGenerators} from '@app/system/sequence-generators/state/sequence-generator.selector';
import {SequenceGenerator} from '@app/shared/models/sequence-generator.model';
import {findPagedSequenceGeneratorsAction} from '@app/system/sequence-generators/state/sequence-generator.action';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => SequenceGeneratorLookup),
    multi: true
};

@Component({
    selector: 'lcms-sequence-generator-lookup',
    templateUrl: './sequence-generator.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class SequenceGeneratorLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly: boolean = false;
    @Output() select: EventEmitter<SequenceGenerator> = new EventEmitter<SequenceGenerator>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('filterRef', {static: true}) filterEl!: ElementRef;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    sequenceGenerators$: Observable<SequenceGenerator[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl('');
    sequenceGenerator!: SequenceGenerator;
    cols: any[] = [
        {field: 'code', header: 'Code', style: {width: '40%'}},
        {field: 'description', header: 'Description', style: {width: '40%'}},
        {field: 'action', header: '', style: {width: '4em', 'text-align': 'center'}}
    ];

    constructor(private store: Store<any>) {
        this.sequenceGenerators$ = this.store.pipe(select(selectSequenceGenerators));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(findPagedSequenceGeneratorsAction({
            filter: this.filterCtl.value,
            page: 1,
        }));
        this.focusOnInput();
    }

    writeValue(sequenceGenerator: SequenceGenerator): void {
        if (sequenceGenerator === null) {
            //this.sequenceGenerator = null;
            this.control.reset();
        }

        if (this.sequenceGenerator !== sequenceGenerator) {
            this.sequenceGenerator = sequenceGenerator;
            // this.onChange(sequenceGenerator);
            if (sequenceGenerator) {
                this.control.setValue(sequenceGenerator.code + ' - ' + sequenceGenerator.description);
            }
        }
    }

    registerOnChange(fn: any): void {
        // this.onChange = (val: SequenceGenerator) => {};
    }

    registerOnTouched(fn: any): void {
    }

    setDisabledState(isDisabled: boolean): void {
    }

    doSelect(sequenceGenerator: SequenceGenerator) {
        this.select.emit(sequenceGenerator);
        this.writeValue(sequenceGenerator);
        this.hideDialog();
    }

    showDialog = () => {
        this.visible = true;
    };

    hideDialog = () => {
        this.visible = false;
    };

    onShowDialog() {
        setTimeout(() => {
            this.focusOnInput();
        }, 500);
    }

    search() {
        this.store.dispatch(findPagedSequenceGeneratorsAction({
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
        this.store.dispatch(findPagedSequenceGeneratorsAction({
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
