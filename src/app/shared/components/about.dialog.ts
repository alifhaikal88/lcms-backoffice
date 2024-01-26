import {
    AfterViewInit,
    ChangeDetectionStrategy,
    ChangeDetectorRef,
    Component,
    EventEmitter,
    Input,
    OnDestroy,
    OnInit,
    Output
} from '@angular/core';
import {FormBuilder} from '@angular/forms';
import {FlowData} from "@app/shared/models/flow-data.model";

@Component({
    selector: 'lcms-about-dialog',
    templateUrl: './about.dialog.html',
    changeDetection: ChangeDetectionStrategy.OnPush
})

export class AboutDialog implements OnInit, OnDestroy, AfterViewInit {

    @Input() flowData!: FlowData;
    @Input() display: boolean = false;
    @Input() showDrafter: boolean = true;
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();
    interval;

    constructor(public fb: FormBuilder,
                public cdr: ChangeDetectorRef) {
        this.interval = setInterval(() => {
            this.cdr.markForCheck();
        }, 1000);
    }

    ngOnInit() {
    }

    ngAfterViewInit(): void {
    }

    onShow() {
    }

    onHide() {
        this.onClose.emit(false);
    }

    ngOnDestroy(): void {
        this.onClose.unsubscribe();
        clearInterval(this.interval)
    }
}
