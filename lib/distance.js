import { lookupPostcode } from "./postcodes";

const earthRadiusMiles = 3958.8;

function toRadians(value) {
  return (value * Math.PI) / 180;
}

export function haversine(lat1, lng1, lat2, lng2) {
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusMiles * c;
}

export function getDistanceFromPostcode(postcode, practitioner) {
  const location = lookupPostcode(postcode);

  if (!location || !practitioner) {
    return null;
  }

  return haversine(
    location.lat,
    location.lng,
    practitioner.lat,
    practitioner.lng,
  );
}
