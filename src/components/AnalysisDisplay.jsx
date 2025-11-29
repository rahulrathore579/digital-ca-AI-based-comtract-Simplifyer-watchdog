function AnalysisDisplay({ result }) {
    if (!result) return null;

    const getRiskColor = (score) => {
        if (score >= 70) return '#ef4444'; // red
        if (score >= 40) return '#f59e0b'; // orange
        return '#10b981'; // green
    };

    const getSeverityBadge = (severity) => {
        const colors = {
            high: { bg: '#fee2e2', text: '#991b1b' },
            medium: { bg: '#fef3c7', text: '#92400e' },
            low: { bg: '#d1fae5', text: '#065f46' }
        };
        const style = colors[severity.toLowerCase()] || colors.low;

        return (
            <span
                className="severity-badge"
                style={{ backgroundColor: style.bg, color: style.text }}
            >
                {severity.toUpperCase()}
            </span>
        );
    };

    return (
        <div className="analysis-container">
            <div className="risk-header">
                <div className="risk-score-large">
                    <div
                        className="score-circle"
                        style={{ backgroundColor: getRiskColor(result.risk_score) }}
                    >
                        {result.risk_score}
                    </div>
                    <p>Risk Score</p>
                </div>

                <div className="risk-summary">
                    <h2>Analysis Result: {result.recommendation}</h2>
                    <p className="tldr"><strong>TL;DR:</strong> {result.tldr}</p>
                </div>
            </div>

            <div className="analysis-section">
                <h3>📝 Executive Summary</h3>
                <p>{result.summary}</p>
            </div>

            <div className="analysis-section">
                <h3>🔑 Key Points</h3>
                <div className="key-points-grid">
                    {Object.entries(result.key_points).map(([category, points]) => (
                        <div key={category} className="key-point-card">
                            <h4>{category.replace(/_/g, ' ').toUpperCase()}</h4>
                            <ul>
                                {points.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <div className="risk-section">
                <h3>⚠️ Identified Risks & Issues</h3>
                {result.risks.length === 0 ? (
                    <p className="no-risks">No significant risks identified.</p>
                ) : (
                    <div className="risks-list">
                        {result.risks.map((risk, index) => (
                            <div key={index} className="risk-item">
                                <h4>
                                    {risk.type.replace(/_/g, ' ').toUpperCase()}
                                    {getSeverityBadge(risk.severity)}
                                </h4>
                                <p>{risk.explanation}</p>

                                {risk.clause && (
                                    <div className="clause-box">
                                        "{risk.clause}"
                                    </div>
                                )}

                                {risk.suggested_revision && (
                                    <div className="suggestion-box">
                                        <strong>💡 Suggestion:</strong> {risk.suggested_revision}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default AnalysisDisplay;
