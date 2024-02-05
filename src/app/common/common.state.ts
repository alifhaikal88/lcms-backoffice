import {ActionReducerMap, createFeatureSelector} from '@ngrx/store';
import {CountryCodeState} from '@app/common/country-codes/state/country-code.state';
import {StateCodeState} from '@app/common/state-codes/state/state-code.state';
import {countryCodeReducer} from '@app/common/country-codes/state/country-code.reducer';
import {stateCodeReducer} from '@app/common/state-codes/state/state-code.reducer';
import {departmentReducer} from "@app/common/departments/state/department.reducer";
import {DepartmentState} from "@app/common/departments/state/department.state";
import {BankCodeState} from "@app/common/bank-codes/state/bank-code.state";
import {bankCodeReducer} from "@app/common/bank-codes/state/bank-code.reducer";
import {UniversityCodeState} from "@app/common/university-codes/state/university-code.state";
import {universityCodeReducer} from "@app/common/university-codes/state/university-code.reducer";
import {accountCodeReducer} from "@app/common/account-codes/state/account-code.reducer";
import {AccountCodeState} from "@app/common/account-codes/state/account-code.state";

export const FEATURE_NAME = 'common';
export const selectCommonModuleState = createFeatureSelector<CommonState>(
    FEATURE_NAME
);


export interface CommonState {
    countryCodeState: CountryCodeState;
    stateCodeState: StateCodeState;
    bankCodeState: BankCodeState;
    accountCodeState: AccountCodeState;
    universityCodeState: UniversityCodeState;
    departmentState: DepartmentState;
}

export const reducers: ActionReducerMap<CommonState> = {
    countryCodeState: countryCodeReducer,
    stateCodeState: stateCodeReducer,
    bankCodeState: bankCodeReducer,
    accountCodeState: accountCodeReducer,
    universityCodeState: universityCodeReducer,
    departmentState: departmentReducer,
};
