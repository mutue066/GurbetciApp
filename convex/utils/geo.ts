/**
 * Geo-Utility Funktionen für GPS-Verifizierung
 * 
 * Verwendet die Haversine-Formel um die Distanz zwischen
 * zwei GPS-Koordinaten zu berechnen.
 */

/**
 * Berechnet die Distanz zwischen zwei Koordinaten in Metern
 * (Haversine-Formel)
 */
export function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371e3; // Erdradius in Metern
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) ** 2 +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Prüft ob zwei Punkte innerhalb einer bestimmten Distanz sind
 * Default: 500 Meter
 */
export function isNearby(
  userLat: number,
  userLon: number,
  reportLat: number,
  reportLon: number,
  maxDistanceMeters: number = 500
): boolean {
  return (
    haversineDistance(userLat, userLon, reportLat, reportLon) <=
    maxDistanceMeters
  );
}
