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
    PartnerGarnishmentDraftPage
} from '@app/payment/partner-garnishments/pages/workflow/partner-garnishment-draft.page';
import {Store} from '@ngrx/store';
import {PartnerGarnishmentTaskSummary} from '@app/shared/models/partner-garnishment.model';
import {PartnerGarnishmentState} from '@app/payment/partner-garnishments/store/partner-garnishment.state';
import {
    loadPartnerGarnishmentAction,
    resetPartnerGarnishmentAction
} from '@app/payment/partner-garnishments/store/partner-garnishment.action';

@Component({
    selector: 'lcms-partner-garnishment-task-page',
    templateUrl: './partner-garnishment-task.page.html'
})
export class PartnerGarnishmentTaskPage implements OnDestroy, OnChanges {

    @ViewChild('taskPanel', {read: ViewContainerRef}) taskPanel!: ViewContainerRef;
    @Input() partnerGarnishmentTask!: PartnerGarnishmentTaskSummary | null;
    componentRef!: ComponentRef<any>;

    constructor(private viewContainerRef: ViewContainerRef,
                public store: Store<PartnerGarnishmentState>) {
    }

    ngOnChanges(changes: { [propName: string]: SimpleChange }) {
        const change = changes['partnerGarnishmentTask'] as SimpleChange;
        if (change && change.firstChange) {
            console.log(this.partnerGarnishmentTask);
            if (this.partnerGarnishmentTask && this.partnerGarnishmentTask?.flowState !== null) {
                if (this.componentRef) {
                    this.componentRef.destroy();
                }
            }
        } else {
            console.log(this.partnerGarnishmentTask?.flowState)
            if (this.partnerGarnishmentTask?.flowState === FlowState.DRAFTED) {
                console.log(this.partnerGarnishmentTask);
                this.componentRef = this.viewContainerRef.createComponent(PartnerGarnishmentDraftPage);
            }
            if (this.partnerGarnishmentTask?.flowState === FlowState.REGISTERED) {
                console.log(this.partnerGarnishmentTask);
                this.componentRef = this.viewContainerRef.createComponent(PartnerGarnishmentDraftPage);
            }
            if (this.partnerGarnishmentTask?.flowState === FlowState.CHECKED) {
                console.log(this.partnerGarnishmentTask);
                this.componentRef = this.viewContainerRef.createComponent(PartnerGarnishmentDraftPage);
            }
            this.componentRef.instance.partnerGarnishmentTask = this.partnerGarnishmentTask;
            // if(!this.partnerGarnishmentTask?.document){
            this.store.dispatch(loadPartnerGarnishmentAction(this.partnerGarnishmentTask.document));
            // }
        }
    }

    ngOnDestroy() {
        this.store.dispatch(resetPartnerGarnishmentAction());
        if (this.componentRef) {
            this.componentRef.destroy();
        }
    }
}
