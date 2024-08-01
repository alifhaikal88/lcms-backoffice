import {Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {debounceTime, Observable} from 'rxjs';
import {ConfirmationService} from 'primeng/api';
import {Router} from '@angular/router';
import {ContributorService, ContributorServiceResult} from '@app/shared/models/contributor-service.model';
import {findPagedContributorServicesAction,} from '@app/registry/contributor-services/store/contributor-service.action';
import {selectContributorServiceResult} from '@app/registry/contributor-services/store/contributor-service.selector';
import {LIMIT} from "@app/app.constants";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ContributorServiceStatus} from "@app/shared/models/contributor-service-status.enum";

@Component({
    selector: 'lcms-contributor-service-list-page',
    templateUrl: './contributor-service-list.page.html'
})
export class ContributorServiceListPage implements OnInit {
    contributorServices$: Observable<ContributorServiceResult>;
    selected: ContributorService | null = null;
    searchForm: FormGroup;
    protected readonly LIMIT = LIMIT;
    limit: number = this.LIMIT;

    constructor(
        private store: Store<any>,
        private fb: FormBuilder,
        private confirmationService: ConfirmationService,
        private router: Router) {
        this.contributorServices$ = this.store.pipe(select(selectContributorServiceResult));

        this.searchForm = this.fb.group({
            filter: [''],
            serviceStatus: [ContributorServiceStatus.ENLISTED, Validators.required]
        });
    }

    ngOnInit(): void {
        this.search();

        this.searchForm.valueChanges.pipe(
            debounceTime(300) // debounce for 300 ms
        ).subscribe(() => {
            if (this.searchForm.valid) {
                this.search();
            }
        });
    }

    search() {
        this.store.dispatch(findPagedContributorServicesAction({
            filter: this.searchForm.controls['filter'].value,
            serviceStatus: this.searchForm.controls['serviceStatus'].value,
            limit: this.limit,
            page: 1
        }));
    }

    reset() {
        this.searchForm.controls['filter'].setValue('');
        this.searchForm.controls['serviceStatus'].setValue(ContributorServiceStatus.ENLISTED);
    }

    loadContributorServices($event: any) {
        this.limit = $event.rows || 10;
        const offset = $event.first || 0;
        const computedPage = (offset / this.limit) + 1;
        this.store.dispatch(findPagedContributorServicesAction({
            filter: this.searchForm.controls['filter'].value,
            serviceStatus: this.searchForm.controls['serviceStatus'].value,
            limit: this.limit,
            page: computedPage,
        }));
    }

    view(contributorService: ContributorService) {
        this.router.navigate(['/registry/contributor-services', contributorService.uuid]);
    }

}
