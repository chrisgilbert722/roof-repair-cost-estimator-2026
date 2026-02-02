export interface RoofRepairInput {
    roofSqFt: number;
    roofMaterial: 'asphalt' | 'metal' | 'tile' | 'flat';
    damageType: 'missing-shingles' | 'leak' | 'storm' | 'structural';
    severity: 'minor' | 'moderate' | 'major';
    pitch: 'low' | 'standard' | 'steep';
    accessibility: 'easy' | 'moderate' | 'difficult';
    region: 'low' | 'average' | 'high';
}

export interface RoofRepairResult {
    totalLow: number;
    totalHigh: number;
    laborCostLow: number;
    laborCostHigh: number;
    materialCostLow: number;
    materialCostHigh: number;
    repairTimeframe: string;
    insuranceLikelihood: string;
    materialLabel: string;
    severityNote: string;
}

export function calculateRoofRepairCost(input: RoofRepairInput): RoofRepairResult {
    // Base repair costs by severity
    const baseCosts: Record<string, { low: number; high: number }> = {
        'minor': { low: 150, high: 750 },
        'moderate': { low: 750, high: 2500 },
        'major': { low: 2500, high: 6500 }
    };

    // Roof material multipliers
    const materialMultipliers: Record<string, number> = {
        'asphalt': 1.00,
        'metal': 1.25,
        'tile': 1.35,
        'flat': 1.20
    };

    // Roof size multipliers
    const getSizeMultiplier = (sqFt: number): number => {
        if (sqFt < 1500) return 1.00;
        if (sqFt <= 2500) return 1.20;
        return 1.35;
    };

    // Pitch multipliers
    const pitchMultipliers: Record<string, number> = {
        'low': 1.00,
        'standard': 1.15,
        'steep': 1.30
    };

    // Accessibility multipliers
    const accessMultipliers: Record<string, number> = {
        'easy': 1.00,
        'moderate': 1.15,
        'difficult': 1.25
    };

    // Region multipliers
    const regionMultipliers: Record<string, number> = {
        'low': 1.00,
        'average': 1.15,
        'high': 1.30
    };

    // Repair timeframes
    const timeframes: Record<string, string> = {
        'minor': '1-2 hours',
        'moderate': '1-2 days',
        'major': '2-5 days'
    };

    // Insurance likelihood by damage type
    const insuranceLikelihoods: Record<string, string> = {
        'missing-shingles': 'Low - typically maintenance',
        'leak': 'Moderate - depends on cause',
        'storm': 'High - usually covered',
        'structural': 'High - usually covered'
    };

    // Get multipliers
    const baseCost = baseCosts[input.severity];
    const materialMult = materialMultipliers[input.roofMaterial];
    const sizeMult = getSizeMultiplier(input.roofSqFt);
    const pitchMult = pitchMultipliers[input.pitch];
    const accessMult = accessMultipliers[input.accessibility];
    const regionMult = regionMultipliers[input.region];

    // Combined multiplier
    const combinedMult = materialMult * sizeMult * pitchMult * accessMult * regionMult;

    // Calculate total cost
    const totalLow = Math.round(baseCost.low * combinedMult);
    const totalHigh = Math.round(baseCost.high * combinedMult);

    // Labor is approximately 60% of total
    const laborCostLow = Math.round(totalLow * 0.60);
    const laborCostHigh = Math.round(totalHigh * 0.60);

    // Materials is approximately 40% of total
    const materialCostLow = Math.round(totalLow * 0.40);
    const materialCostHigh = Math.round(totalHigh * 0.40);

    // Labels
    const materialLabels: Record<string, string> = {
        'asphalt': 'Asphalt Shingles',
        'metal': 'Metal Roof',
        'tile': 'Tile Roof',
        'flat': 'Flat / Membrane'
    };

    const severityNotes: Record<string, string> = {
        'minor': 'Minor repair',
        'moderate': 'Moderate repair',
        'major': 'Major repair'
    };

    return {
        totalLow,
        totalHigh,
        laborCostLow,
        laborCostHigh,
        materialCostLow,
        materialCostHigh,
        repairTimeframe: timeframes[input.severity],
        insuranceLikelihood: insuranceLikelihoods[input.damageType],
        materialLabel: materialLabels[input.roofMaterial],
        severityNote: severityNotes[input.severity]
    };
}
