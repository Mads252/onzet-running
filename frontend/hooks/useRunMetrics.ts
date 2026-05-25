type Coordinate = {
  latitude: number;
  longitude: number;
};

const toRadians = (degrees: number): number => {
  return (degrees * Math.PI) / 180;
};

export const getDistanceInKm = (start: Coordinate, end: Coordinate): number => {
  const earthRadiusKm = 6371;

  const dLat = toRadians(end.latitude - start.latitude);
  const dLon = toRadians(end.longitude - start.longitude);

  const lat1 = toRadians(start.latitude);
  const lat2 = toRadians(end.latitude);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusKm * c;
};
// This getDistanceInMeters is only used at the moment for
// trying to prevent gps jumps, might remove later and just
// use the one with km or another one
export const getDistanceInMeters = (
  start: Coordinate,
  end: Coordinate
): number => {
  const earthRadiusM = 6371000;

  const dLat = toRadians(end.latitude - start.latitude);
  const dLon = toRadians(end.longitude - start.longitude);

  const lat1 = toRadians(start.latitude);
  const lat2 = toRadians(end.latitude);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadiusM * c;
};

export const getTotalDistanceInKm = (locations: Coordinate[][]): number => {
  let total = 0;

  for (const segment of locations) {
    if (segment.length < 2) continue;

    for (let i = 1; i < segment.length; i++) {
      total += getDistanceInKm(segment[i - 1], segment[i]);
    }
  }

  return total;
};

export const getPaceInMinPerKm = (
  distanceKm: number,
  elapsedSeconds: number
): number => {
  if (distanceKm <= 0) return 0;
  return elapsedSeconds / 60 / distanceKm;
};
// export const getPaceSecondsPerKm = (distanceKm: number, elapsedSeconds: number): number | null => {
//   if (distanceKm <= 0.01) return null; // avoid noise early
//   return Math.round(elapsedSeconds / distanceKm);
// };

export const formatPace = (paceMinPerKm: number): string => {
  if (!isFinite(paceMinPerKm) || paceMinPerKm <= 0) {
    return "--:--";
  }

  const minutes = Math.floor(paceMinPerKm);
  const seconds = Math.round((paceMinPerKm - minutes) * 60);

  if (seconds === 60) {
    return `${minutes + 1}:00`;
  }

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

export const formatElapsedTime = (elapsedSeconds: number): string => {
  const hours = Math.floor(elapsedSeconds / 3600);
  const minutes = Math.floor((elapsedSeconds % 3600) / 60);
  const seconds = elapsedSeconds % 60;

  // If 1 hour or more → show HH:MM:SS
  if (hours > 0) {
    return `${hours.toString().padStart(2, "0")}:${minutes
      .toString()
      .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  }

  // Otherwise → show MM:SS
  return `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
};
