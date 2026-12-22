
import { useState } from 'react';
import type { FormEvent } from 'react';

import FormField from './FormField';
import SuccessMessage from './SuccessMessage';

import { submitReferral } from '../api/referralApi';

import type { ReferralInput } from '../types/referral';

const initialForm: ReferralInput = {
  patientName: '',
  phoneNumber: '',
  programmeLevel: '',
  dischargeDate: '',
  precautions: '',
  consent: false,
};

type FieldName = keyof ReferralInput;

function validateField(
  name: FieldName,
  value: ReferralInput[FieldName]
): string {
  switch (name) {
    case 'patientName': {
      if (typeof value !== 'string' || !value.trim()) {
        return 'Patient name is required.';
      }

      if (value.trim().length < 2 || value.trim().length > 80) {
        return 'Name must be between 2 and 80 characters.';
      }

      return '';
    }

    case 'phoneNumber': {
      if (typeof value !== 'string' || !value.trim()) {
        return 'Phone number is required.';
      }

      if (!/^[6-9]\d{9}$/.test(value.trim())) {
        return 'Enter a 10-digit Indian mobile number.';
      }

      return '';
    }

    case 'programmeLevel':
      return value ? '' : 'Please select a programme level.';

    case 'dischargeDate': {
      if (typeof value !== 'string' || !value) {
        return 'Discharge date is required.';
      }

      const selected = new Date(`${value}T00:00:00`);

      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const minimum = new Date(today);
      minimum.setDate(today.getDate() - 30);

      const maximum = new Date(today);
      maximum.setDate(today.getDate() + 30);

      if (
        Number.isNaN(selected.getTime()) ||
        selected < minimum ||
        selected > maximum
      ) {
        return 'Date must be within 30 days before or after today.';
      }

      return '';
    }

    case 'precautions':
      if (typeof value === 'string' && value.length > 500) {
        return 'Maximum 500 characters allowed.';
      }

      return '';

    case 'consent':
      return value === true ? '' : 'Patient consent is required.';
  }
}

function ReferralForm() {
  const [form, setForm] = useState<ReferralInput>(initialForm);

  const [errors, setErrors] = useState<
    Partial<Record<FieldName, string>>
  >({});

  const [touched, setTouched] = useState<
    Partial<Record<FieldName, boolean>>
  >({});

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState('');

  function handleChange<K extends FieldName>(
    name: K,
    value: ReferralInput[K]
  ) {
    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    if (touched[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: validateField(name, value),
      }));
    }

    setApiError('');
  }

  function handleBlur(name: FieldName) {
    setTouched((previous) => ({
      ...previous,
      [name]: true,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: validateField(name, form[name]),
    }));
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const newErrors: Partial<
      Record<FieldName, string>
    > = {};

    (Object.keys(form) as FieldName[]).forEach((field) => {
      const error = validateField(field, form[field]);

      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);

    setTouched({
      patientName: true,
      phoneNumber: true,
      programmeLevel: true,
      dischargeDate: true,
      precautions: true,
      consent: true,
    });

    if (Object.values(newErrors).some(Boolean)) {
      return;
    }

    setSubmitting(true);
    setApiError('');

    try {
      await submitReferral(form);
      setSuccess(true);
    } catch {
      setApiError(
        'Something went wrong. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setForm(initialForm);
    setErrors({});
    setTouched({});
    setSuccess(false);
    setApiError('');
  }

  if (success) {
    return <SuccessMessage onReset={resetForm} />;
  }

  return (
    <section className="form-card">
      <h2>Patient information</h2>

      <p className="card-description">
        Enter the patient's details below.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <FormField
          label="Patient name"
          htmlFor="patientName"
          error={touched.patientName ? errors.patientName : ''}
        >
          <input
            id="patientName"
            type="text"
            placeholder="Enter patient's full name"
            value={form.patientName}
            maxLength={80}
            onChange={(e) =>
              handleChange('patientName', e.target.value)
            }
            onBlur={() => handleBlur('patientName')}
          />
        </FormField>

        <FormField
          label="Phone number"
          htmlFor="phoneNumber"
          error={touched.phoneNumber ? errors.phoneNumber : ''}
        >
          <input
            id="phoneNumber"
            type="tel"
            placeholder="Enter 10-digit mobile number"
            value={form.phoneNumber}
            maxLength={10}
            onChange={(e) =>
              handleChange('phoneNumber', e.target.value)
            }
            onBlur={() => handleBlur('phoneNumber')}
          />
        </FormField>

        <FormField
          label="Programme level"
          htmlFor="programmeLevel"
          error={
            touched.programmeLevel
              ? errors.programmeLevel
              : ''
          }
        >
          <select
            id="programmeLevel"
            value={form.programmeLevel}
            onChange={(e) =>
              handleChange('programmeLevel', e.target.value)
            }
            onBlur={() => handleBlur('programmeLevel')}
          >
            <option value="">Select programme level</option>
            <option value="Level 1">Level 1</option>
            <option value="Level 2">Level 2</option>
            <option value="Level 3">Level 3</option>
          </select>
        </FormField>

        <FormField
          label="Discharge date"
          htmlFor="dischargeDate"
          error={
            touched.dischargeDate
              ? errors.dischargeDate
              : ''
          }
        >
          <input
            id="dischargeDate"
            type="date"
            value={form.dischargeDate}
            onChange={(e) =>
              handleChange('dischargeDate', e.target.value)
            }
            onBlur={() => handleBlur('dischargeDate')}
          />
        </FormField>

        <FormField
          label="Precautions"
          htmlFor="precautions"
          optional
          error={
            touched.precautions ? errors.precautions : ''
          }
        >
          <textarea
            id="precautions"
            rows={4}
            maxLength={500}
            placeholder="Enter any important patient precautions..."
            value={form.precautions}
            onChange={(e) =>
              handleChange('precautions', e.target.value)
            }
            onBlur={() => handleBlur('precautions')}
          />

          <div className="character-count">
            {form.precautions.length}/500 characters
          </div>
        </FormField>

        <div className="consent-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) =>
                handleChange('consent', e.target.checked)
              }
              onBlur={() => handleBlur('consent')}
            />

            <span>
              The patient has agreed to be contacted by
              Wellshift <span className="required">*</span>
            </span>
          </label>

          {touched.consent && errors.consent && (
            <small className="error">
              {errors.consent}
            </small>
          )}
        </div>

        {apiError && (
          <div className="api-error" role="alert">
            {apiError}
          </div>
        )}

        <button
          type="submit"
          className="submit-button"
          disabled={submitting}
        >
          {submitting ? 'Submitting...' : 'Submit referral'}
        </button>

        <p className="required-note">
          * Required fields
        </p>
      </form>
    </section>
  );
}

export default ReferralForm;
