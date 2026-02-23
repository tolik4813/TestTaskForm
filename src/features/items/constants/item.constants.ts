export const ITEM_CONSTANTS = {
    INITIAL: {
        name: '',
        unit: 'EACH',
        laborUnitRate: 0,
    },
    UNITS: Object.freeze(['EACH', 'SQ-M'] as const),
  } as const;
