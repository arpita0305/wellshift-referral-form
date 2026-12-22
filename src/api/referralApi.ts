import type {
    ReferralInput,
    ReferralResponse
  } from '../types/referral';
  
  export async function submitReferral(
    data: ReferralInput
  ): Promise<ReferralResponse> {
  
    await new Promise((resolve) =>
      setTimeout(resolve, 800)
    );
  
    if (
      data.patientName.trim().toLowerCase() === 'fail'
    ) {
      throw new Error('Something went wrong');
    }
  
    return {
      id: 'REF-1023',
      status: 'new'
    };
  }