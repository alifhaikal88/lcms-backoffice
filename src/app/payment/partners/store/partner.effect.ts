import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {catchError, concatMap, map, switchMap, withLatestFrom} from 'rxjs/operators';
import {select, Store} from '@ngrx/store';
import {of} from 'rxjs';
import {PaymentService} from '@app/services/payment.service';
import {toastSuccessAction} from '@app/shared/store/toast.action';
import {TypedAction} from '@ngrx/store/src/models';
import {Partner} from '@app/shared/models/partner.model';
import {Router} from '@angular/router';
import {
    findPagedPartnersAction,
    findPagedPartnersErrorAction,
    findPagedPartnersSuccessAction,
    findPagedPartnerStatementsAction,
    findPagedPartnerStatementsErrorAction,
    findPagedPartnerStatementsSuccessAction,
    findPartnerByIdAction,
    findPartnerByIdErrorAction,
    findPartnerByIdSuccessAction,
    findPartnerByUuidAction,
    findPartnerByUuidErrorAction,
    findPartnerByUuidSuccessAction,
    lookupPartnersAction,
    lookupPartnersErrorAction,
    lookupPartnersSuccessAction,
    updatePartnerAction,
    updatePartnerErrorAction,
    updatePartnerSuccessAction
} from "@app/payment/partners/store/partner.action";
import {selectPartner} from "@app/payment/partners/store/partner.selector";

@Injectable()
export class PartnerEffects {

    constructor(private action$: Actions,
                private router: Router,
                private store: Store<any>,
                private paymentService: PaymentService) {
    }

    findPagedPartners$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedPartnersAction),
            switchMap(action => this.paymentService.findPagedPartners(action.filter, action.limit, action.page)
                .pipe(
                    map((result) => findPagedPartnersSuccessAction(result)),
                    catchError(error => of(findPagedPartnersErrorAction(error)))
                )
            ),
        ));

    lookupPagedPartners$ = createEffect(() =>
        this.action$.pipe(
            ofType(lookupPartnersAction),
            switchMap(action => this.paymentService.lookupPartners(action.filter)
                .pipe(
                    map((choices) => lookupPartnersSuccessAction({choices: choices})),
                    catchError(error => of(lookupPartnersErrorAction(error)))
                )
            ),
        ));

    findPartnerById$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPartnerByIdAction),
            switchMap(action => this.paymentService.findPartnerById(action.id)
                .pipe(
                    map((result) => findPartnerByIdSuccessAction(result)),
                    catchError(error => of(findPartnerByIdErrorAction(error))))),
        ));

    findPartnerByUuid$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPartnerByUuidAction),
            switchMap(action => this.paymentService.findPartnerByUuid(action.uuid)
                .pipe(
                    map((result) => findPartnerByUuidSuccessAction(result)),
                    catchError(error => of(findPartnerByUuidErrorAction(error))))),
        ));

    updatePartner$ = createEffect(() =>
        this.action$.pipe(
            ofType(updatePartnerAction),
            switchMap(Partner => this.paymentService.updatePartner(Partner)
                .pipe(
                    map(success => updatePartnerSuccessAction(success)),
                    catchError(error => of(updatePartnerErrorAction(error)))
                )
            ),
            withLatestFrom(this.store.pipe(select(selectPartner))),
            concatMap(([action, partner]: [TypedAction<any>, Partner]) => [
                findPartnerByIdAction({id: partner.id || 0}), // todo
                toastSuccessAction({
                    payload: {
                        life: 2000,
                        severity: 'success',
                        summary: 'Partner has been updated',
                    }
                })
            ])
        ));


    findPagedPartnerStatements$ = createEffect(() =>
        this.action$.pipe(
            ofType(findPagedPartnerStatementsAction),
            switchMap(action => this.paymentService.findPagedPartnerStatements(action.partner,action.limit, action.page)
                .pipe(
                    map((result) => findPagedPartnerStatementsSuccessAction(result)),
                    catchError(error => of(findPagedPartnerStatementsErrorAction(error)))
                )
            ),
        ));

}
