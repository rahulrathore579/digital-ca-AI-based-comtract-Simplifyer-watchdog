function KeyPointsSection({ keyPoints }) {
    const sections = [
        { key: 'payment_terms', title: '💰 Payment Terms', icon: '💳' },
        { key: 'obligations', title: '📋 Your Obligations', icon: '📝' },
        { key: 'renewal_cancellation', title: '🔄 Renewal & Cancellation', icon: '🔁' },
        { key: 'penalties', title: '⚠️ Penalties', icon: '💸' },
        { key: 'hidden_fees', title: '🔍 Hidden Fees', icon: '👁️' }
    ];

    return (
        <div className="section key-points-section">
            <div className="section-header">
                <h3>🔑 Key Contract Points</h3>
            </div>
            <div className="section-content">
                <div className="key-points-grid">
                    {sections.map(section => {
                        const items = keyPoints[section.key] || [];
                        if (items.length === 0) return null;

                        return (
                            <div key={section.key} className="key-point-card">
                                <h4>
                                    <span className="icon">{section.icon}</span>
                                    {section.title}
                                </h4>
                                <ul>
                                    {items.map((item, index) => (
                                        <li key={index}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default KeyPointsSection;
