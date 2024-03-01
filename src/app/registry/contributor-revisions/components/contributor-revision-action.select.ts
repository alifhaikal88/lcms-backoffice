import {Component, EventEmitter, forwardRef, Input, OnDestroy, OnInit, Output} from '@angular/core';
import {ControlValueAccessor, NG_VALUE_ACCESSOR} from '@angular/forms';
import {ContributorRevisionAction} from "@app/shared/models/contributor-revision-action.enum";
import {ContributorRevisionActionPipe} from "@app/shared/pipes/contributor-revision-action.pipe";

export const CONTROL_VALUE_ACCESSOR: any = {
    provide: NG_VALUE_ACCESSOR,
    useExisting: forwardRef(() => ContributorRevisionActionSelect),
    multi: true
};

@Component({
    selector: 'lcms-contributor-revision-action-select',
    templateUrl: './contributor-revision-action.select.html',
    providers: [CONTROL_VALUE_ACCESSOR]
})

export class ContributorRevisionActionSelect implements ControlValueAccessor, OnInit, OnDestroy {

    @Input() forceSelection = true;
    @Input() hideFloatLabel = true;
    @Output() onSelect: EventEmitter<ContributorRevisionAction> = new EventEmitter<ContributorRevisionAction>();
    options: any[] = [];
    option: any;

    constructor(private pipe: ContributorRevisionActionPipe) {
    }

    ngOnInit(): void {
        for (let val in ContributorRevisionAction) {
            this.options.push({
                value: val,
                label: this.pipe.transform(ContributorRevisionAction[val.toString() as keyof typeof ContributorRevisionAction])
            })
        }
    }

    private onChange(val) {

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
        this.onChange(this.option);
        this.onSelect.emit(obj);
    }

    ngOnDestroy(): void {
    }
}
