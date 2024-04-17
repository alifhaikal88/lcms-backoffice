import {ActivatedRoute, Router} from '@angular/router';
import {UntilDestroy, untilDestroyed} from '@ngneat/until-destroy';
import {Store} from '@ngrx/store';
import {Component, OnDestroy, OnInit} from '@angular/core';
import {ConfirmationService} from 'primeng/api';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {Observable} from "rxjs";
import {filter} from "rxjs/operators";
import {ContributionRevisionTracker} from "@app/shared/models/contribution-revision-tracker.model";
import {
    selectContributionRevisionTracker,
    selectContributionRevisionTrackers
} from "@app/frontdesk/registry/store/registry.selector";
import {
    lookupContributionRevisionTrackerByRevisionNoAction,
    lookupContributionRevisionTrackersByMilitaryIdAction
} from "@app/frontdesk/registry/store/registry.action";

@UntilDestroy()
@Component({
    selector: 'lcms-contribution-revision-tracker-page',
    templateUrl: './contribution-revision-tracker.page.html',
})
export class ContributionRevisionTrackerPage implements OnInit, OnDestroy {
    revisionForm: FormGroup;
    contributorForm: FormGroup;
    contributionRevisionTracker$: Observable<ContributionRevisionTracker>;
    contributionRevisionTracker: ContributionRevisionTracker;
    contributionRevisionTrackers$: Observable<ContributionRevisionTracker[]>;
    contributionRevisionEvents = [];

    constructor(
        private store: Store<any>,
        public route: ActivatedRoute,
        public router: Router,
        private fb: FormBuilder) {
        this.contributionRevisionTracker$ = this.store.select(selectContributionRevisionTracker);
        this.contributionRevisionTrackers$ = this.store.select(selectContributionRevisionTrackers);
        this.revisionForm = this.fb.group({
            revisionNo: [null, Validators.required],
        });
        this.contributorForm = this.fb.group({
            militaryId: [null, Validators.required],
        });

        this.contributionRevisionTracker$.pipe(
            untilDestroyed(this),
            filter(tracker => tracker.uuid != null))
            .subscribe(tracker => {
                this.contributionRevisionTracker = tracker;
                this.contributionRevisionEvents = [
                    {state: 'Requested', date: this.contributionRevisionTracker.requestedDate},
                    {state: 'Processing', date: this.contributionRevisionTracker.processingDate},
                    {state: 'Approved', date: this.contributionRevisionTracker.approvedDate},
                ]
            });

    }

    ngOnInit(): void {
    }

    searchContributionRevision() {
        if (this.revisionForm.valid) {
            this.store.dispatch(lookupContributionRevisionTrackerByRevisionNoAction({revisionNo: this.revisionForm.controls['revisionNo'].value}));
        }
    }

    searchContributionRevisions() {
        if (this.contributorForm.valid) {
            this.store.dispatch(lookupContributionRevisionTrackersByMilitaryIdAction({militaryId: this.contributorForm.controls['militaryId'].value}));
        }
    }

    back() {
        this.router.navigate(['frontdesk']);
    }

    ngOnDestroy(): void {
    }
}
