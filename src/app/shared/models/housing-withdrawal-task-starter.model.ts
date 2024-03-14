import {UniversityCode} from "@app/shared/models/university-code.model";

export interface HousingWithdrawalTaskStarter {
    militaryId: string;
}


export const initHousingWithdrawalDrafter: HousingWithdrawalTaskStarter = {
    militaryId: ""
};

