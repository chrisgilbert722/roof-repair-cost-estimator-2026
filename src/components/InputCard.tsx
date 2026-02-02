import { RoofRepairInput } from '../logic/roofRepairCalculations';

interface InputCardProps {
    values: RoofRepairInput;
    onChange: (values: RoofRepairInput) => void;
}

export default function InputCard({ values, onChange }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="roofSqFt">Roof Size (sq ft)</label>
                    <input
                        type="number"
                        id="roofSqFt"
                        min="500"
                        max="10000"
                        value={values.roofSqFt}
                        onChange={(e) => onChange({ ...values, roofSqFt: Number(e.target.value) })}
                    />
                </div>
                <div>
                    <label htmlFor="roofMaterial">Roof Material</label>
                    <select
                        id="roofMaterial"
                        value={values.roofMaterial}
                        onChange={(e) => onChange({ ...values, roofMaterial: e.target.value as RoofRepairInput['roofMaterial'] })}
                    >
                        <option value="asphalt">Asphalt Shingles</option>
                        <option value="metal">Metal</option>
                        <option value="tile">Tile</option>
                        <option value="flat">Flat / Membrane</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="damageType">Damage Type</label>
                    <select
                        id="damageType"
                        value={values.damageType}
                        onChange={(e) => onChange({ ...values, damageType: e.target.value as RoofRepairInput['damageType'] })}
                    >
                        <option value="missing-shingles">Missing Shingles</option>
                        <option value="leak">Leak / Water Intrusion</option>
                        <option value="storm">Storm / Hail Damage</option>
                        <option value="structural">Structural Damage</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="severity">Damage Severity</label>
                    <select
                        id="severity"
                        value={values.severity}
                        onChange={(e) => onChange({ ...values, severity: e.target.value as RoofRepairInput['severity'] })}
                    >
                        <option value="minor">Minor Repair</option>
                        <option value="moderate">Moderate Repair</option>
                        <option value="major">Major Repair</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="pitch">Roof Pitch</label>
                    <select
                        id="pitch"
                        value={values.pitch}
                        onChange={(e) => onChange({ ...values, pitch: e.target.value as RoofRepairInput['pitch'] })}
                    >
                        <option value="low">Low Slope</option>
                        <option value="standard">Standard Pitch</option>
                        <option value="steep">Steep Pitch</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="accessibility">Accessibility</label>
                    <select
                        id="accessibility"
                        value={values.accessibility}
                        onChange={(e) => onChange({ ...values, accessibility: e.target.value as RoofRepairInput['accessibility'] })}
                    >
                        <option value="easy">Easy Access</option>
                        <option value="moderate">Moderate Access</option>
                        <option value="difficult">Difficult Access</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="region">Labor Cost Region</label>
                    <select
                        id="region"
                        value={values.region}
                        onChange={(e) => onChange({ ...values, region: e.target.value as RoofRepairInput['region'] })}
                    >
                        <option value="low">Low Labor Cost</option>
                        <option value="average">Average Labor Cost</option>
                        <option value="high">High Labor Cost</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
