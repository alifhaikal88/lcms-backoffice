export interface HajjWithdrawalTaskStarter {
    militaryNo: string;
    departureDate: Date;
    arrivalDate: Date;
    verifiedDate: Date;
}


export const initHajjWithdrawalDrafter: HajjWithdrawalTaskStarter = {
    arrivalDate: undefined, departureDate: undefined, verifiedDate: undefined,
    militaryNo: ""
};

