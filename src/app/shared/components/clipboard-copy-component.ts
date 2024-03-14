import {Component, Input} from "@angular/core";

@Component({
    selector: 'lcms-clipboard-copy',
    templateUrl: './clipboard-copy.component.html',
    styleUrls: ['./clipboard-copy.component.css']
})
export class ClipboardCopyComponent {

    @Input() textToCopy: string = '';
    clicked = false; // Add this line

    copyText() {
        this.clicked = true; // Set to true when icon is clicked
        navigator.clipboard.writeText(this.textToCopy).then(() => {
            setTimeout(() => this.clicked = false, 1000); // Reset after 1 second
        }, (err) => {
            console.error('Error copying text: ', err);
        });
    }

}
