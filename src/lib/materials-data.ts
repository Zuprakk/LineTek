
export type Material = {
  id: string;
  technology: 'FDM' | 'SLA';
  properties: {
    strength: number;
    heatResistance: number;
    flexibility: number;
    detail: number;
  };
};

export const materialsData: Material[] = [
  // FDM Materials
  {
    id: 'pla',
    technology: 'FDM',
    properties: {
      strength: 5,
      heatResistance: 2,
      flexibility: 2,
      detail: 7,
    },
  },
  {
    id: 'petg',
    technology: 'FDM',
    properties: {
      strength: 7,
      heatResistance: 4,
      flexibility: 4,
      detail: 6,
    },
  },
  {
    id: 'abs-asa',
    technology: 'FDM',
    properties: {
      strength: 8,
      heatResistance: 7,
      flexibility: 3,
      detail: 6,
    },
  },
  {
    id: 'tpu',
    technology: 'FDM',
    properties: {
      strength: 4,
      heatResistance: 3,
      flexibility: 10,
      detail: 5,
    },
  },
  {
    id: 'pa-cf',
    technology: 'FDM',
    properties: {
      strength: 10,
      heatResistance: 9,
      flexibility: 2,
      detail: 7,
    },
  },
  // SLA Materials
  {
    id: 'standard-resin',
    technology: 'SLA',
    properties: {
      strength: 3,
      heatResistance: 2,
      flexibility: 1,
      detail: 10,
    },
  },
  {
    id: 'tough-2000-resin',
    technology: 'SLA',
    properties: {
      strength: 8,
      heatResistance: 4,
      flexibility: 5,
      detail: 9,
    },
  },
  {
    id: 'high-temp-resin',
    technology: 'SLA',
    properties: {
      strength: 6,
      heatResistance: 10,
      flexibility: 1,
      detail: 9,
    },
  },
];
