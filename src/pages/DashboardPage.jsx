import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getContracts, deleteContract, getUpcomingRenewals } from '../services/api';
import UpcomingRenewals from '../components/UpcomingRenewals';

function DashboardPage() {
    const [contracts, setContracts] = useState([]);
    const [renewals, setRenewals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [sortBy, setSortBy] = useState('date'); // date, risk, renewal
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        setError(null);

        try {
            const [contractsData, renewalsData] = await Promise.all([
                getContracts(),
                getUpcomingRenewals(30)
            ]);
            setContracts(contractsData);
            setRenewals(renewalsData);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, filename) => {
        if (!window.confirm(`Are you sure you want to delete "${filename}"?`)) {
            return;
        }

        try {
            await deleteContract(id);
            // Reload data
            loadData();
        } catch (err) {
            alert(`Error deleting contract: ${err.message}`);
        }
    };

    const getRiskColor = (score) => {
        if (score >= 70) return '#ef4444'; // red
        if (score >= 40) return '#f59e0b'; // orange
        return '#3b82f6'; // blue
    };

    const getRiskBadgeClass = (level) => {
        if (level === 'High Risk') return 'risk-badge risk-high';
        if (level === 'Needs Changes') return 'risk-badge risk-medium';
        return 'risk-badge risk-low';
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getSortedContracts = () => {
        let filtered = contracts;

        // Filter by search term
        if (searchTerm) {
            filtered = filtered.filter(c =>
                c.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.summary.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Sort
        const sorted = [...filtered];
        if (sortBy === 'date') {
            sorted.sort((a, b) => new Date(b.upload_date) - new Date(a.upload_date));
        } else if (sortBy === 'risk') {
            sorted.sort((a, b) => b.overall_risk_score - a.overall_risk_score);
        } else if (sortBy === 'renewal') {
            sorted.sort((a, b) => {
                if (!a.renewal_date) return 1;
                if (!b.renewal_date) return -1;
                return new Date(a.renewal_date) - new Date(b.renewal_date);
            });
        }

        return sorted;
    };

    if (loading) {
        return (
            <div className="page-content">
                <div className="loading-container">
                    <div className="loader"></div>
                    <p>Loading contracts...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="page-content">
                <div className="error-message">
                    <h3>Error Loading Contracts</h3>
                    <p>{error}</p>
                    <button onClick={loadData}>Retry</button>
                </div>
            </div>
        );
    }

    const sortedContracts = getSortedContracts();

    return (
        <div className="page-content">
            <div className="dashboard-header">
                <h1>📊 Contract Dashboard</h1>
                <p className="subtitle">Manage and track your contracts</p>
            </div>

            {renewals.length > 0 && (
                <UpcomingRenewals renewals={renewals} onContractClick={(id) => navigate(`/contract/${id}`)} />
            )}

            <div className="dashboard-controls">
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="🔍 Search contracts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="sort-controls">
                    <label>Sort by:</label>
                    <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="date">Upload Date</option>
                        <option value="risk">Risk Score</option>
                        <option value="renewal">Renewal Date</option>
                    </select>
                </div>
            </div>

            {sortedContracts.length === 0 ? (
                <div className="empty-state">
                    <h3>No Contracts Found</h3>
                    <p>{searchTerm ? 'Try a different search term' : 'Upload your first contract to get started'}</p>
                    <button onClick={() => navigate('/')}>Upload Contract</button>
                </div>
            ) : (
                <div className="contracts-grid">
                    {sortedContracts.map((contract) => (
                        <div key={contract.id} className="contract-card">
                            <div className="contract-card-header">
                                <h3 onClick={() => navigate(`/contract/${contract.id}`)}>
                                    {contract.filename}
                                </h3>
                                <button
                                    className="delete-icon-btn"
                                    onClick={() => handleDelete(contract.id, contract.filename)}
                                    title="Delete contract"
                                >
                                    🗑️
                                </button>
                            </div>

                            <div className="contract-card-body">
                                <p className="contract-summary">{contract.summary}</p>

                                <div className="contract-meta">
                                    <div className="meta-item">
                                        <span className="meta-label">Upload Date:</span>
                                        <span>{formatDate(contract.upload_date)}</span>
                                    </div>

                                    {contract.renewal_date && (
                                        <div className="meta-item">
                                            <span className="meta-label">Renewal:</span>
                                            <span>{formatDate(contract.renewal_date)}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="contract-card-footer">
                                    <div className="risk-score-mini">
                                        <div
                                            className="risk-score-bar"
                                            style={{
                                                width: `${contract.overall_risk_score}%`,
                                                backgroundColor: getRiskColor(contract.overall_risk_score)
                                            }}
                                        ></div>
                                        <span className="risk-score-value">{contract.overall_risk_score}/100</span>
                                    </div>
                                    <span className={getRiskBadgeClass(contract.risk_level)}>
                                        {contract.risk_level}
                                    </span>
                                </div>
                            </div>

                            <button
                                className="view-btn"
                                onClick={() => navigate(`/contract/${contract.id}`)}
                            >
                                View Details →
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default DashboardPage;
