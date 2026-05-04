import { useEffect, useState } from "react";
import ServiceCard from "../components/ServiceCard";
import { getApiErrorMessage, servicesApi } from "../api/apiClient";

function ServicesSection() {
  const [services, setServices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadServices = async () => {
      try {
        setIsLoading(true);
        const data = await servicesApi.getAll();
        setServices(data);
        setError("");
      } catch (serviceError) {
        setError(getApiErrorMessage(serviceError, "Unable to load services right now. Please try again shortly."));
      } finally {
        setIsLoading(false);
      }
    };

    loadServices();
  }, []);

  return (
    <section id="services" className="section-spacing bg-cloud">
      <div className="section-shell">
        <span className="inline-flex rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-primary shadow-sm">
          Services
        </span>
        <h2 className="section-heading mt-6">Thoughtful care for everyday and ongoing health needs</h2>
        <p className="section-copy">
          Browse the services available from the backend catalog. This section is ready to consume your existing
          `/api/services` endpoint.
        </p>

        {isLoading && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="glass-card h-64 animate-pulse bg-white/80" />
            ))}
          </div>
        )}

        {!isLoading && error && <div className="status-message mt-10 bg-red-50 text-red-600">{error}</div>}

        {!isLoading && !error && services.length > 0 && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={service._id ?? service.name} service={service} index={index} />
            ))}
          </div>
        )}

        {!isLoading && !error && services.length === 0 && (
          <div className="glass-card mt-10 p-6 text-sm leading-7 text-slategray">
            <p className="font-semibold text-ink">No services available right now.</p>
            <p className="mt-2">When the backend service catalog is populated, the offerings will appear here automatically.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default ServicesSection;
