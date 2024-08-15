import {
    AfterViewInit,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    EventEmitter,
    Input, OnChanges,
    OnDestroy,
    OnInit,
    Output, SimpleChanges
} from '@angular/core';
import {FormBuilder} from '@angular/forms';
import {Flowdata} from "@app/shared/models/flowdata.model";

@Component({
    selector: 'lcms-about-dialog',
    templateUrl: './about.dialog.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class AboutDialog implements OnInit, OnDestroy, OnChanges, AfterViewInit {
    @Input() flowdata!: Flowdata;
    @Input() display: boolean = false;
    @Input() showDrafter: boolean = true;
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();
    // interval;

    constructor(public fb: FormBuilder,
                public cdr: ChangeDetectorRef) {
        // this.interval = setInterval(() => {
        //     this.cdr.markForCheck();
        // }, 1000);
    }

    ngOnInit() {
    }

    ngAfterViewInit(): void {
        console.log(this.flowdata);
    }

    ngOnChanges(changes: SimpleChanges) {
        if (changes['flowdata']) {
            console.log('Data:', changes['flowdata'].currentValue);
        }
    }

    onShow() {
    }

    onHide() {
        this.onClose.emit(false);
    }

    ngOnDestroy(): void {
        this.onClose.unsubscribe();
        // clearInterval(this.interval)
    }
}
