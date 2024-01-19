import {StateCode} from '@app/shared/models/state-code.model';
import {VendorType} from '@app/shared/models/vendor-type.enum';

export interface VendorRegisterer {
    ssmNo: string;
    name: string;
    address1: string;
    address2: string;
    address3: string;
    postcode: string;
    stateCode: StateCode;
    email: string;
    phone: string;
    picName: string;
    picPhone: string;
    picEmail: string;
    remarks: string;
    vendorType: VendorType;
}
