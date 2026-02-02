import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import AdContainer from './components/AdContainer';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import Footer from './components/Footer';
import { RoofRepairInput, calculateRoofRepairCost } from './logic/roofRepairCalculations';

const defaultValues: RoofRepairInput = {
    roofSqFt: 1800,
    roofMaterial: 'asphalt',
    damageType: 'leak',
    severity: 'moderate',
    pitch: 'standard',
    accessibility: 'easy',
    region: 'average'
};

export default function App() {
    const [values, setValues] = useState<RoofRepairInput>(defaultValues);
    const result = calculateRoofRepairCost(values);

    return (
        <div className="container">
            <Header />
            <InputCard values={values} onChange={setValues} />
            <ResultsPanel result={result} />
            <AdContainer slot="native-mid" format="horizontal" />
            <BreakdownTable result={result} />
            <SEOText />
            <Footer />
            <AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
