import React, { useEffect, useState } from 'react';
import { useEntity } from '@backstage/plugin-catalog-react';

type TestResults = {
  component: string;
  passed: number;
  failed: number;
  total: number;
};

export function TestResultsContent() {
  const { entity } = useEntity();
  const componentName = entity.metadata.name;
  const [results, setResults] = useState<TestResults | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:7008/test-results/${componentName}`)
      .then(res => {
        if (!res.ok) throw new Error(`No test results found for "${componentName}"`);
        return res.json();
      })
      .then(data => { setResults(data); setLoading(false); })
      .catch(err => { setError(err.message); setLoading(false); });
  }, [componentName]);

  if (loading) return <p>Loading test results...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!results) return null;

  return (
    <div style={{ padding: '24px' }}>
      <h2>Test Results: {results.component}</h2>
      <table style={{ borderCollapse: 'collapse', minWidth: '300px' }}>
        <tbody>
          <tr>
            <td style={{ padding: '8px 16px', fontWeight: 'bold' }}>Passed</td>
            <td style={{ padding: '8px 16px', color: 'green' }}>{results.passed}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px 16px', fontWeight: 'bold' }}>Failed</td>
            <td style={{ padding: '8px 16px', color: results.failed > 0 ? 'red' : 'inherit' }}>{results.failed}</td>
          </tr>
          <tr>
            <td style={{ padding: '8px 16px', fontWeight: 'bold' }}>Total</td>
            <td style={{ padding: '8px 16px' }}>{results.total}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
