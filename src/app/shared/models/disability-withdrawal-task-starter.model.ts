import {UniversityCode} from "@app/shared/models/university-code.model";

export interface DisabilityWithdrawalTaskStarter {
    militaryId: string;
}


export const initDisabilityWithdrawalDrafter: DisabilityWithdrawalTaskStarter = {
    militaryId: ""
};

