import {Component, EventEmitter, Input, OnDestroy, Output} from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from '@angular/platform-browser';

@Component({
    selector: 'lcms-entry-viewer',
    templateUrl: './entry-viewer.dialog.html'
})
export class EntryViewerDialog implements OnDestroy {
    @Input() fileType: string;
    @Input() fileSrc: SafeResourceUrl;
    @Input() visible: boolean = false;
    @Output() onClose: EventEmitter<boolean> = new EventEmitter<boolean>();

    constructor() {
    }

    onHide() {
        this.onClose.emit(false);
    }

    ngOnDestroy(): void {
        this.onClose.unsubscribe();
    }
}

