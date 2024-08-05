import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';
import {CountryCodeState} from '@app/common/country-codes/store/country-code.state';
import {StateCodeState} from '@app/common/state-codes/store/state-code.state';
import {countryCodeReducer} from '@app/common/country-codes/store/country-code.reducer';
import {stateCodeReducer} from '@app/common/state-codes/store/state-code.reducer';
import {departmentReducer} from "@app/common/departments/store/department.reducer";
import {DepartmentState} from "@app/common/departments/store/department.state";
import {BankCodeState} from "@app/common/bank-codes/store/bank-code.state";
import {bankCodeReducer} from "@app/common/bank-codes/store/bank-code.reducer";
import {accountCodeReducer} from "@app/common/account-codes/store/account-code.reducer";
import {AccountCodeState} from "@app/common/account-codes/store/account-code.state";
import {BusinessMonthState} from "@app/common/business-months/store/business-month.state";
import {businessMonthReducer} from "@app/common/business-months/store/business-month.reducer";
import {BusinessYearState} from "@app/common/business-years/store/business-year.state";
import {businessYearReducer} from "@app/common/business-years/store/business-year.reducer";
import {PositionCodeState} from "@app/common/position-codes/store/position-code.state";
import {positionCodeReducer} from "@app/common/position-codes/store/position-code.reducer";

export const FEATURE_NAME = 'common';
export const selectCommonModuleState = createFeatureSelector<CommonState>(
    FEATURE_NAME
);


export interface CommonState {
    countryCodeState: CountryCodeState;
    stateCodeState: StateCodeState;
    bankCodeState: BankCodeState;
    accountCodeState: AccountCodeState;
    departmentState: DepartmentState;
    positionCodeState: PositionCodeState;
    businessYearState: BusinessYearState;
    businessMonthState: BusinessMonthState;
}

export const reducers: ActionReducerMap<CommonState> = {
    countryCodeState: countryCodeReducer,
    stateCodeState: stateCodeReducer,
    bankCodeState: bankCodeReducer,
    accountCodeState: accountCodeReducer,
    departmentState: departmentReducer,
    positionCodeState: positionCodeReducer,
    businessYearState: businessYearReducer,
    businessMonthState: businessMonthReducer,
};
