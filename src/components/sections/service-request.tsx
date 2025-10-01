import ServiceRequestForm from '@/components/service-request-form';

export default function ServiceRequest() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">Request a Service</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Ready to get started? Fill out the form below and one of our experts will get in touch with you shortly.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          <ServiceRequestForm />
        </div>
      </div>
    </section>
  );
}
