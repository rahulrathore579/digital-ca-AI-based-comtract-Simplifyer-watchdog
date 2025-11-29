function RiskScoreMeter({ score, recommendation }) {
    const getRiskLevel = (score) => {
        if (score >= 75) return 'High Risk';
        if (score >= 50) return 'Medium Risk';
        if (score >= 25) return 'Low Risk';
        return 'Very Low Risk';
    };

    const getRiskColor = (score) => {
        if (score >= 75) return '#dc2626'; // red
        if (score >= 50) return '#f59e0b'; // orange
        if (score >= 25) return '#fbbf24'; // yellow
        return '#10b981'; // green
    };

    const getRecommendationClass = (rec) => {
        if (rec.toLowerCase().includes('high risk')) return 'rec-high';
        if (rec.toLowerCase().includes('needs changes')) return 'rec-medium';
        if (rec.toLowerCase().includes('review')) return 'rec-low';
        return 'rec-safe';
    };

    const getRecommendationIcon = (rec) => {
        if (rec.toLowerCase().includes('high risk')) return '🚫';
        if (rec.toLowerCase().includes('needs changes')) return '⚠️';
        if (rec.toLowerCase().includes('review')) return '👀';
        return '✅';
    };

    return (
        <div className="risk-score-container">
            <div className="risk-meter-card">
                <h3>Risk Assessment</h3>

                <div className="meter-display">
                    <div className="score-circle" style={{ borderColor: getRiskColor(score) }}>
                        <div className="score-value" style={{ color: getRiskColor(score) }}>
                            {score}
                        </div>
                        <div className="score-label">Risk Score</div>
                    </div>

                    <div className="risk-level" style={{ color: getRiskColor(score) }}>
                        {getRiskLevel(score)}
                    </div>
                </div>

                <div className="risk-bar-container">
                    <div className="risk-bar">
                        <div
                            className="risk-bar-fill"
                            style={{
                                width: `${score}%`,
                                backgroundColor: getRiskColor(score)
                            }}
                        ></div>
                    </div>
                    <div className="risk-bar-labels">
                        <span>0</span>
                        <span>25</span>
                        <span>50</span>
                        <span>75</span>
                        <span>100</span>
                    </div>
                </div>

                <div className={`recommendation-badge ${getRecommendationClass(recommendation)}`}>
                    <span className="rec-icon">{getRecommendationIcon(recommendation)}</span>
                    <span className="rec-text">{recommendation}</span>
                </div>
            </div>
        </div>
    );
}

export default RiskScoreMeter;
