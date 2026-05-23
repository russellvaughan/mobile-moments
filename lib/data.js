import { practitioners, services, categories } from "@/data/seed";

export function getPractitioners() {
  return practitioners;
}

export function getPractitionerById(id) {
  return practitioners.find((practitioner) => practitioner.id === id) ?? null;
}

export function getServices() {
  return services;
}

export function getServiceById(id) {
  return services.find((service) => service.id === id) ?? null;
}

export function getServicesForPractitioner(practitioner) {
  return practitioner.services
    .map((serviceId) => getServiceById(serviceId))
    .filter(Boolean);
}

export function getCategories() {
  return categories;
}

export function practitionerOffersCategory(practitioner, categoryId) {
  if (!categoryId) {
    return true;
  }

  return getServicesForPractitioner(practitioner).some(
    (service) => service.category === categoryId,
  );
}
