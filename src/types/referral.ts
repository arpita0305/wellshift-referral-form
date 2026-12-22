export type ReferralInput = {
    patientName: string;
    phoneNumber: string;
    programmeLevel: string;
    dischargeDate: string;
    precautions: string;
    consent: boolean;
  };
  
  export type ReferralResponse = {
    id: string;
    status: string;
  };