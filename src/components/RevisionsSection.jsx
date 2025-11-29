import { useState } from 'react';

function RevisionsSection({ risks, recommendation }) {
    const [copiedIndex, setCopiedIndex] = useState(null);

    const risksWithRevisions = risks?.filter(risk => risk.suggested_revision) || [];

    const handleCopy = (text, index) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    if (risksWithRevisions.length === 0) {
        return (
            <div className="section revisions-section">
                <div className="section-header">
                    <h3>📝 Suggested Revisions</h3>
                </div>
                <div className="section-content">
                    <p className="no-revisions">
                        No specific revisions suggested. {recommendation === 'Safe to sign'
                            ? 'This contract appears fair as written.'
                            : 'However, consider having a legal professional review it.'}
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="section revisions-section">
            <div className="section-header">
                <h3>📝 Suggested Contract Revisions</h3>
                <p className="section-subtitle">
                    Here are safer alternatives for the risky clauses we found
                </p>
            </div>
            <div className="section-content">
                <div className="revisions-list">
                    {risksWithRevisions.map((risk, index) => (
                        <div key={index} className="revision-card">
                            <div className="revision-header">
                                <h4>{risk.type.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</h4>
                            </div>

                            <div className="comparison-container">
                                <div className="comparison-side original">
                                    <div className="comparison-label">
                                        <span className="icon">❌</span>
                                        <span>Original (Risky)</span>
                                    </div>
                                    <p className="comparison-text">{risk.clause}</p>
                                </div>

                                <div className="comparison-arrow">→</div>

                                <div className="comparison-side suggested">
                                    <div className="comparison-label">
                                        <span className="icon">✅</span>
                                        <span>Suggested (Safer)</span>
                                    </div>
                                    <p className="comparison-text">{risk.suggested_revision}</p>
                                    <button
                                        className="copy-btn"
                                        onClick={() => handleCopy(risk.suggested_revision, index)}
                                    >
                                        {copiedIndex === index ? '✓ Copied!' : '📋 Copy'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="final-recommendation">
                    <h4>💼 Final Recommendation</h4>
                    <p className="recommendation-text">
                        {recommendation}
                    </p>
                    <p className="disclaimer">
                        <strong>Disclaimer:</strong> This analysis is for informational purposes only and does not constitute legal advice.
                        For important contracts, always consult with a qualified legal professional.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default RevisionsSection;
