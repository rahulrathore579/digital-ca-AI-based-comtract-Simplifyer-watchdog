function UpcomingRenewals({ renewals, onContractClick }) {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getUrgencyClass = (days) => {
        if (days <= 7) return 'urgency-high';
        if (days <= 14) return 'urgency-medium';
        return 'urgency-low';
    };

    if (renewals.length === 0) {
        return null;
    }

    return (
        <div className="upcoming-renewals">
            <h2>🔔 Upcoming Renewals</h2>
            <p className="subtitle">Contracts renewing within the next 30 days</p>

            <div className="renewals-list">
                {renewals.map((renewal) => (
                    <div
                        key={renewal.id}
                        className={`renewal-item ${getUrgencyClass(renewal.days_until_renewal)}`}
                        onClick={() => onContractClick(renewal.id)}
                    >
                        <div className="renewal-info">
                            <h4>{renewal.filename}</h4>
                            <span className="renewal-date">
                                📅 {formatDate(renewal.renewal_date)}
                            </span>
                        </div>
                        <div className="renewal-days">
                            <span className="days-count">{renewal.days_until_renewal}</span>
                            <span className="days-label">days</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default UpcomingRenewals;
