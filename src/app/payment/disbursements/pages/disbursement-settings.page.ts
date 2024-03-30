import {AfterViewInit, Component, OnInit} from '@angular/core';
import {select, Store} from '@ngrx/store';
import {Observable, Subject} from 'rxjs';
import {ActivatedRoute, Router} from '@angular/router';
import {selectSequenceGenerators} from '../store/disbursement.selector';
import {ConfirmationService} from "primeng/api";
import {SequenceGenerator} from "@app/shared/models/sequence-generator.model";
import {UntilDestroy, untilDestroyed} from "@ngneat/until-destroy";
import {FormBuilder, FormControl, FormGroup} from "@angular/forms";
import {
    findSequenceGeneratorsAction,
    updateSequenceGeneratorsAction
} from "@app/payment/disbursements/store/disbursement.action";
import {filter} from "rxjs/operators";

@UntilDestroy()
@Component({
    selector: 'lcms-disbursement-settings-page',
    templateUrl: './disbursement-settings.page.html'
})
export class DisbursementSettingsPage implements OnInit, AfterViewInit {
    sequenceGenerators$: Observable<SequenceGenerator[]>;
    sequenceGenerators: SequenceGenerator[];
    updateForm: FormGroup;
    title = 'EFT/Cheque Settings';

    constructor(public confirmationService: ConfirmationService,
                public fb: FormBuilder,
                public store: Store<any>,
                public route: ActivatedRoute,
                public router: Router) {
    }

    ngOnInit() {
        this.createForm();
        this.sequenceGenerators$ = this.store.pipe(select(selectSequenceGenerators));
        this.store.dispatch(findSequenceGeneratorsAction());

        this.sequenceGenerators$.pipe(
            filter(generators => generators.length > 0),
            untilDestroyed(this))
            .subscribe((generators: SequenceGenerator[]) => {
                generators.forEach(generator => {
                    let code = this.replaceAll(generator.code, '.', '_');
                    console.log(code);
                    this.updateForm.addControl(code + "_currentValue", new FormControl(generator.currentValue));
                    this.updateForm.addControl(code + "_incrementValue", new FormControl(generator.incrementValue));
                    this.updateForm.addControl(code + "_referenceFormat", new FormControl(generator.referenceFormat));
                    this.updateForm.addControl(code + "_sequenceFormat", new FormControl(generator.sequenceFormat));
                    this.updateForm.addControl(code + "_prefix", new FormControl(generator.prefix));
                });
            });

        this.sequenceGenerators$.pipe(
            filter(generators => generators.length > 0),
            untilDestroyed(this))
            .subscribe((generators: SequenceGenerator[]) => {
                this.sequenceGenerators = generators;
            });
    }

    update() {
        this.confirmationService.confirm({
            message: 'Are sure you want to perform this action?',
            accept: () => {
                // overlay new values
                this.sequenceGenerators.forEach(generator => {
                    let code = this.replaceAll(generator.code, '.', '_');
                    console.log(code);
                    let incrementValue = this.updateForm.get(code + "_incrementValue").value;
                    let currentValue = this.updateForm.get(code + "_currentValue").value;
                    let prefix = this.updateForm.get(code + "_prefix").value;
                    generator = {
                        ...generator,
                        incrementValue: incrementValue,
                        currentValue: currentValue,
                        prefix: prefix
                    }
                });
                this.store.dispatch(updateSequenceGeneratorsAction({generators: this.sequenceGenerators}));
            }
        });
    }

    createForm() {
        this.updateForm = this.fb.group({});
    }

    replaceAll(str, find, replace) {
        return str.replaceAll(find, replace);
    }

    ngAfterViewInit(): void {
    }

    ngOnDestroy(): void {

    }
}

