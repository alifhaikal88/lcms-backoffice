import {
    Component,
    ComponentRef,
    Input,
    OnChanges,
    OnDestroy,
    SimpleChange,
    ViewChild,
    ViewContainerRef
} from '@angular/core';
import {FlowState} from '@app/shared/models/flow-state.enum';
import {
    GazetteDeclarationDraftPage
} from '@app/accounting/gazette-declarations/pages/workflow/gazette-declaration-draft.page';
import {Store} from '@ngrx/store';
import {GazetteDeclarationTaskSummary} from '@app/shared/models/gazette-declaration.model';
import {GazetteDeclarationState} from '@app/accounting/gazette-declarations/store/gazette-declaration.state';
import {
    loadGazetteDeclarationAction,
    resetGazetteDeclarationAction
} from '@app/accounting/gazette-declarations/store/gazette-declaration.action';

@Component({
    selector: 'lcms-gazette-declaration-task-page',
    templateUrl: './gazette-declaration-task.page.html'
})
export class GazetteDeclarationTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() gazetteDeclarationTask!: GazetteDeclarationTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<GazetteDeclarationState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['gazetteDeclarationTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.gazetteDeclarationTask);
            if (this.gazetteDeclarationTask && this.gazetteDeclarationTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.gazetteDeclarationTask?.flowState)
            if (this.gazetteDeclarationTask?.flowState === FlowState.DRAFTED) {
                console.log(this.gazetteDeclarationTask);
                this.componentRef = this.viewContainerRef.createComponent(GazetteDeclarationDraftPage);
            }
            if (this.gazetteDeclarationTask?.flowState === FlowState.REGISTERED) {
                console.log(this.gazetteDeclarationTask);
                this.componentRef = this.viewContainerRef.createComponent(GazetteDeclarationDraftPage);
            }
            if (this.gazetteDeclarationTask?.flowState === FlowState.CHECKED) {
                console.log(this.gazetteDeclarationTask);
                this.componentRef = this.viewContainerRef.createComponent(GazetteDeclarationDraftPage);
            }
            this.componentRef.instance.gazetteDeclarationTask = this.gazetteDeclarationTask;
            // if(!this.gazetteDeclarationTask?.document){
            this.store.dispatch(loadGazetteDeclarationAction(this.gazetteDeclarationTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetGazetteDeclarationAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
