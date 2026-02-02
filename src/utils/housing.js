const DEFAULT_OCEAN_PROXIMITY = 'INLAND';

export const HOUSING_CONSTRAINTS = {
  longitude: { min: -124.35, max: -114.31 },
  latitude: { min: 32.54, max: 41.95 },
  housing_median_age: { min: 1, max: 52 },
  total_rooms: { min: 1 },
  total_bedrooms: { min: 1 },
  population: { min: 1 },
  households: { min: 1 },
  median_income: { min: 0 },
};

export const OCEAN_PROXIMITY_OPTIONS = [
  'INLAND',
  'NEAR BAY',
  'NEAR OCEAN',
  '<1H OCEAN',
  'ISLAND',
];

export const OCEAN_PROXIMITY_LABELS = {
  'INLAND': 'Interior',
  'NEAR BAY': 'Cerca de Bahía',
  'NEAR OCEAN': 'Cerca del Océano',
  '<1H OCEAN': 'Menos de 1h del Océano',
  'ISLAND': 'Isla',
};

export const getProximityLabel = (value) => {
  return OCEAN_PROXIMITY_LABELS[value] || value;
};

export const createDefaultFeatures = () => ({
  longitude: -122.23,
  latitude: 37.88,
  housing_median_age: 41,
  total_rooms: 9,
  total_bedrooms: 4,
  population: 10,
  households: 126,
  median_income: 8.32,
  ocean_proximity: DEFAULT_OCEAN_PROXIMITY,
});

export const validateFeatures = (features) => {
  const errors = [];

  if (features.longitude < HOUSING_CONSTRAINTS.longitude.min || features.longitude > HOUSING_CONSTRAINTS.longitude.max) {
    errors.push(`Longitud debe estar entre ${HOUSING_CONSTRAINTS.longitude.min} y ${HOUSING_CONSTRAINTS.longitude.max}`);
  }

  if (features.latitude < HOUSING_CONSTRAINTS.latitude.min || features.latitude > HOUSING_CONSTRAINTS.latitude.max) {
    errors.push(`Latitud debe estar entre ${HOUSING_CONSTRAINTS.latitude.min} y ${HOUSING_CONSTRAINTS.latitude.max}`);
  }

  if (features.housing_median_age < HOUSING_CONSTRAINTS.housing_median_age.min || features.housing_median_age > HOUSING_CONSTRAINTS.housing_median_age.max) {
    errors.push(`Edad de vivienda debe estar entre ${HOUSING_CONSTRAINTS.housing_median_age.min} y ${HOUSING_CONSTRAINTS.housing_median_age.max}`);
  }

  if (features.total_rooms < HOUSING_CONSTRAINTS.total_rooms.min) {
    errors.push('Total de habitaciones debe ser mayor a 0');
  }

  if (features.total_bedrooms < HOUSING_CONSTRAINTS.total_bedrooms.min) {
    errors.push('Total de dormitorios debe ser mayor a 0');
  }

  if (features.population < HOUSING_CONSTRAINTS.population.min) {
    errors.push('Población debe ser mayor a 0');
  }

  if (features.households < HOUSING_CONSTRAINTS.households.min) {
    errors.push('Número de hogares debe ser mayor a 0');
  }

  if (features.median_income < HOUSING_CONSTRAINTS.median_income.min) {
    errors.push('Ingreso mediano debe ser mayor o igual a 0');
  }

  return errors;
};

export const formatPrice = (price) => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
};
