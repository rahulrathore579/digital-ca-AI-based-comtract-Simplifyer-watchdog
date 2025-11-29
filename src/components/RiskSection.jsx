import { useState } from 'react';

function RiskSection({ risks }) {
    const [expandedRisk, setExpandedRisk] = useState(null);

    if (!risks || risks.length === 0) {
        return (
            <div className="section risk-section">
                <div className="section-header">
                    <h3>✅ Risk Analysis</h3>
                </div>
                <div className="section-content">
                    <div className="no-risks">
                        <p className="success-message">
                            🎉 No major risks detected! This contract appears to be fair and balanced.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    const getSeverityClass = (severity) => {
        switch (severity.toLowerCase()) {
            case 'high': return 'severity-high';
            case 'medium': return 'severity-medium';
            case 'low': return 'severity-low';
            default: return 'severity-medium';
        }
    };

    const getSeverityIcon = (severity) => {
        switch (severity.toLowerCase()) {
            case 'high': return '🚨';
            case 'medium': return '⚠️';
            case 'low': return 'ℹ️';
            default: return '⚠️';
        }
    };

    const formatRiskType = (type) => {
        return type.split('_').map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    };

    return (
        <div className="section risk-section">
            <div className="section-header">
                <h3>🚩 Red Flags & Risks Identified</h3>
                <span className="risk-count">{risks.length} risk{risks.length !== 1 ? 's' : ''} found</span>
            </div>
            <div className="section-content">
                <div className="risks-list">
                    {risks.map((risk, index) => (
                        <div
                            key={index}
                            className={`risk-card ${getSeverityClass(risk.severity)} ${expandedRisk === index ? 'expanded' : ''}`}
                        >
                            <div
                                className="risk-header"
                                onClick={() => setExpandedRisk(expandedRisk === index ? null : index)}
                            >
                                <div className="risk-title">
                                    <span className="severity-icon">{getSeverityIcon(risk.severity)}</span>
                                    <span className="risk-type">{formatRiskType(risk.type)}</span>
                                    <span className={`severity-badge ${getSeverityClass(risk.severity)}`}>
                                        {risk.severity}
                                    </span>
                                </div>
                                <span className="expand-icon">{expandedRisk === index ? '−' : '+'}</span>
                            </div>

                            {expandedRisk === index && (
                                <div className="risk-details">
                                    <div className="risk-detail-block">
                                        <h5>📝 Problematic Clause:</h5>
                                        <p className="clause-text">"{risk.clause}"</p>
                                    </div>

                                    <div className="risk-detail-block">
                                        <h5>💡 Why This Is Risky:</h5>
                                        <p>{risk.explanation}</p>
                                    </div>

                                    {risk.suggested_revision && (
                                        <div className="risk-detail-block suggested-revision">
                                            <h5>✅ Suggested Safer Wording:</h5>
                                            <p className="revision-text">"{risk.suggested_revision}"</p>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default RiskSection;
