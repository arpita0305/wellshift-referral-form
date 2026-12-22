
type SuccessMessageProps = {
    onReset: () => void;
  };
  
  function SuccessMessage({ onReset }: SuccessMessageProps) {
    return (
      <section className="form-card success-card">
        <div className="success-icon">✓</div>
  
        <h2>Referral sent!</h2>
  
        <p>
          A Care Manager will contact the patient
          within 24 hours.
        </p>
  
        <button
          type="button"
          className="submit-button"
          onClick={onReset}
        >
          Refer another patient
        </button>
      </section>
    );
  }
  
  export default SuccessMessage;
  