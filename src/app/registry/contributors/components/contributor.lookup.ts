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
import {selectContributorChoices} from '@app/registry/contributors/state/contributor.selector';
import {lookupContributorsAction} from '@app/registry/contributors/state/contributor.action';
import {Contributor} from '@app/shared/models/contributor.model';

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributorLookup),
    multi: true
};

@Component({
    selector: 'lcms-contributor-lookup',
    templateUrl: './contributor.lookup.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ContributorLookup implements ControlValueAccessor, OnInit, OnChanges, OnDestroy {
    @Input() visible: boolean = false;
    @Input() readonly:boolean = false;
    @Output() onSelect: EventEmitter<Contributor> = new EventEmitter<Contributor>();
    @ViewChild('dlg', {static: true}) dialog!: Dialog;
    @ViewChild('fld', {static: true}) inputField!: ElementRef;

    contributors$: Observable<Contributor[]>;
    control: FormControl = new FormControl();
    filterCtl: FormControl = new FormControl();
    contributor: Contributor | null = null;
    private onChange: (value: Contributor) => void;

    constructor(private store: Store<any>) {
        this.contributors$ = this.store.pipe(select(selectContributorChoices));
    }

    ngOnChanges(changes: SimpleChanges) {
    }

    ngOnInit() {
        this.store.dispatch(lookupContributorsAction({
            filter: this.filterCtl.value,
        }));
        this.focusOnInput();
    }

    writeValue(contributor: Contributor): void {
        if (contributor === null) {
            this.contributor = null;
            this.control.reset();
        }

        if (this.contributor !== contributor) {
            this.contributor = contributor;
            if (contributor) {
                this.control.setValue(contributor.militaryId + ' - ' + contributor.name);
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

    doSelect(contributor: Contributor) {
        this.onSelect.emit(contributor);
        this.writeValue(contributor);
        if(this.onChange) {
            this.onChange(contributor);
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
        this.store.dispatch(lookupContributorsAction({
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
