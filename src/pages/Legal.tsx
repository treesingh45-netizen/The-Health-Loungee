export function Legal() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[var(--color-background)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h1 className="text-4xl font-serif text-[var(--color-primary)] mb-8">Legal Information</h1>
        <div className="prose prose-stone max-w-none">
          <p className="text-[var(--color-text-light)] mb-6">
            The Health Lounge is committed to protecting your privacy and ensuring you have a positive experience on our website and in our clinic.
          </p>
          <h2 className="text-2xl font-serif text-[var(--color-primary)] mt-8 mb-4">Privacy Policy</h2>
          <p className="text-[var(--color-text-light)] mb-6">
            We collect personal information such as your name, contact details, and medical history solely for the purpose of providing aesthetic treatments. We do not sell or share your data with third parties without your explicit consent.
          </p>
          <h2 className="text-2xl font-serif text-[var(--color-primary)] mt-8 mb-4">Terms & Conditions</h2>
          <p className="text-[var(--color-text-light)] mb-6">
            By booking an appointment or using our services, you agree to our terms. Appointments must be cancelled at least 24 hours in advance to avoid a cancellation fee.
          </p>
          <h2 className="text-2xl font-serif text-[var(--color-primary)] mt-8 mb-4">Medical Disclaimer</h2>
          <p className="text-[var(--color-text-light)] mb-6">
            The content provided on this website is for informational purposes only and is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
          </p>
        </div>
      </div>
    </div>
  );
}
