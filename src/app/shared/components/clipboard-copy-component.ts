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

        if (navigator.clipboard) {
            navigator.clipboard.writeText(this.textToCopy).then(() => {
                setTimeout(() => this.clicked = false, 1000); // Reset after 1 second
            }).catch(err => {
                console.error('Error copying text: ', err);
                this.fallbackCopyText(this.textToCopy); // Use fallback if clipboard API fails
            });
        } else {
            console.warn('Clipboard API not available, using fallback');
            this.fallbackCopyText(this.textToCopy);
        }
    }

    fallbackCopyText(text) {
        // Create a temporary textarea element to copy text from
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);

        // Select the text inside the textarea
        textArea.select();
        textArea.setSelectionRange(0, text.length); // For mobile devices

        try {
            // Copy the text
            document.execCommand('copy');
            console.log('Fallback: Text copied to clipboard');
        } catch (err) {
            console.error('Fallback: Unable to copy text', err);
        }

        // Remove the temporary textarea element
        document.body.removeChild(textArea);

        // Reset clicked state after 1 second
        setTimeout(() => this.clicked = false, 1000);
    }
}
