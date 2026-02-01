import { useState } from 'react';

interface SavingsInput {
    childAge: number;
    monthlyContribution: number;
    expectedReturn: number;
    yearsUntilCollege: number;
}

const SAVINGS_TIPS: string[] = [
    '529 plans offer tax-advantaged growth for education',
    'Many states offer tax deductions for contributions',
    'Funds can be used for tuition, books, and room & board',
    'Unused funds can be transferred to other family members'
];

const fmt = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n);

function App() {
    const [values, setValues] = useState<SavingsInput>({ childAge: 5, monthlyContribution: 300, expectedReturn: 6, yearsUntilCollege: 13 });
    const handleChange = (field: keyof SavingsInput, value: number) => setValues(prev => ({ ...prev, [field]: value }));

    // Calculate future value using compound interest with monthly contributions
    // FV = P * [(1 + r)^n - 1] / r where P = monthly payment, r = monthly rate, n = total months
    const monthlyRate = values.expectedReturn / 100 / 12;
    const totalMonths = values.yearsUntilCollege * 12;
    const totalContributions = values.monthlyContribution * totalMonths;

    let estimatedFundValue = 0;
    if (monthlyRate > 0 && totalMonths > 0) {
        estimatedFundValue = Math.round(values.monthlyContribution * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate));
    } else if (totalMonths > 0) {
        estimatedFundValue = totalContributions;
    }

    const investmentGrowth = Math.max(0, estimatedFundValue - totalContributions);

    const breakdownData = [
        { label: 'Total Contributions', value: fmt(totalContributions), isTotal: false },
        { label: 'Investment Growth', value: fmt(investmentGrowth), isTotal: false },
        { label: 'Estimated Fund Value', value: fmt(estimatedFundValue), isTotal: true }
    ];

    return (
        <main style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <header style={{ textAlign: 'center', marginBottom: 'var(--space-2)' }}>
                <h1 style={{ marginBottom: 'var(--space-2)' }}>College Savings (529 Plan) Calculator (2026)</h1>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem' }}>Estimate future college fund value</p>
            </header>

            <div className="card">
                <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                        <div>
                            <label htmlFor="childAge">Child's Current Age</label>
                            <input id="childAge" type="number" min="0" max="17" step="1" value={values.childAge || ''} onChange={(e) => handleChange('childAge', parseInt(e.target.value) || 0)} placeholder="5" />
                        </div>
                        <div>
                            <label htmlFor="yearsUntilCollege">Years Until College</label>
                            <input id="yearsUntilCollege" type="number" min="1" max="18" step="1" value={values.yearsUntilCollege || ''} onChange={(e) => handleChange('yearsUntilCollege', parseInt(e.target.value) || 0)} placeholder="13" />
                        </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                        <div>
                            <label htmlFor="monthlyContribution">Monthly Contribution ($)</label>
                            <input id="monthlyContribution" type="number" min="0" max="10000" step="25" value={values.monthlyContribution || ''} onChange={(e) => handleChange('monthlyContribution', parseInt(e.target.value) || 0)} placeholder="300" />
                        </div>
                        <div>
                            <label htmlFor="expectedReturn">Expected Annual Return (%)</label>
                            <input id="expectedReturn" type="number" min="0" max="15" step="0.5" value={values.expectedReturn || ''} onChange={(e) => handleChange('expectedReturn', parseFloat(e.target.value) || 0)} placeholder="6" />
                        </div>
                    </div>
                    <button className="btn-primary" type="button">Calculate Savings</button>
                </div>
            </div>

            <div className="card results-panel">
                <div className="text-center">
                    <h2 className="result-label" style={{ marginBottom: 'var(--space-2)' }}>Estimated College Fund Value</h2>
                    <div className="result-hero">{fmt(estimatedFundValue)}</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: 'var(--space-2)' }}>after {values.yearsUntilCollege} years</div>
                </div>
                <hr className="result-divider" />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)', textAlign: 'center' }}>
                    <div>
                        <div className="result-label">Total Contributions</div>
                        <div className="result-value">{fmt(totalContributions)}</div>
                    </div>
                    <div style={{ borderLeft: '1px solid #BAE6FD', paddingLeft: 'var(--space-4)' }}>
                        <div className="result-label">Investment Growth</div>
                        <div className="result-value" style={{ color: investmentGrowth > 0 ? '#16A34A' : 'var(--color-text-primary)' }}>{fmt(investmentGrowth)}</div>
                    </div>
                </div>
            </div>

            <div className="card" style={{ borderLeft: '4px solid var(--color-primary)' }}>
                <h3 style={{ fontSize: '1.125rem', marginBottom: 'var(--space-4)' }}>529 Plan Considerations</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 'var(--space-3)' }}>
                    {SAVINGS_TIPS.map((item, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: '0.9375rem', color: 'var(--color-text-secondary)' }}>
                            <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: 'var(--color-primary)', flexShrink: 0 }} />{item}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="ad-container"><span>Advertisement</span></div>

            <div className="card" style={{ padding: 0 }}>
                <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)' }}>
                    <h3 style={{ fontSize: '1rem' }}>Savings Breakdown</h3>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9375rem' }}>
                    <tbody>
                        {breakdownData.map((row, i) => (
                            <tr key={i} style={{ borderBottom: i === breakdownData.length - 1 ? 'none' : '1px solid var(--color-border)', backgroundColor: row.isTotal ? '#F0F9FF' : (i % 2 ? '#F8FAFC' : 'transparent') }}>
                                <td style={{ padding: 'var(--space-3) var(--space-6)', color: 'var(--color-text-secondary)', fontWeight: row.isTotal ? 600 : 400 }}>{row.label}</td>
                                <td style={{ padding: 'var(--space-3) var(--space-6)', textAlign: 'right', fontWeight: 600, color: row.isTotal ? 'var(--color-primary)' : 'var(--color-text-primary)' }}>{row.value}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div style={{ maxWidth: 600, margin: '0 auto', fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                <p>This calculator provides estimates of potential 529 plan growth based on assumed contribution amounts and returns. Actual investment performance varies and past returns do not guarantee future results. The figures shown are estimates only and do not constitute investment or financial advice. 529 plan rules and tax benefits differ by state. Consult a qualified financial advisor for personalized guidance.</p>
            </div>

            <footer style={{ textAlign: 'center', padding: 'var(--space-8) var(--space-4)', color: 'var(--color-text-muted)', borderTop: '1px solid var(--color-border)', marginTop: 'var(--space-8)' }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 'var(--space-4)', fontSize: '0.875rem' }}>
                    <li>• Estimates only</li><li>• Simplified assumptions</li><li>• Free to use</li>
                </ul>
                <nav style={{ marginTop: 'var(--space-4)', display: 'flex', gap: 'var(--space-4)', justifyContent: 'center' }}>
                    <a href="https://scenariocalculators.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: '#94A3B8', fontSize: '0.75rem' }}>Privacy Policy</a>
                    <span style={{ color: '#64748B' }}>|</span>
                    <a href="https://scenariocalculators.com/terms" target="_blank" rel="noopener noreferrer" style={{ color: '#94A3B8', fontSize: '0.75rem' }}>Terms of Service</a>
                </nav>
                <p style={{ marginTop: 'var(--space-4)', fontSize: '0.75rem' }}>&copy; 2026 College Savings Calculator</p>
            </footer>

            <div className="ad-container ad-sticky"><span>Advertisement</span></div>
        </main>
    );
}

export default App;
