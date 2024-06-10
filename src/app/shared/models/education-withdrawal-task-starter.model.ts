import {UniversityCode} from "@app/shared/models/university-code.model";

export interface EducationWithdrawalTaskStarter {
    militaryNo: string;
    universityCode: UniversityCode;
    receiptDate:Date;
    receiptNo:string;
}


export const initEducationWithdrawalDrafter: EducationWithdrawalTaskStarter = {
    receiptDate: undefined, receiptNo: "",
    universityCode: undefined,
    militaryNo: ""
};

