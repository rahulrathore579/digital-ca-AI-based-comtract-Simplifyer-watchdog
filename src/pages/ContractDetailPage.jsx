import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getContractById, deleteContract, emailContractReport } from '../services/api';
import { useAuth } from '../context/AuthContext';
import AnalysisDisplay from '../components/AnalysisDisplay';

function ContractDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [contract, setContract] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [emailLoading, setEmailLoading] = useState(false);
    const [emailSuccess, setEmailSuccess] = useState(false);
    const [emailError, setEmailError] = useState(null);

    useEffect(() => {
        loadContract();
    }, [id]);

    const loadContract = async () => {
        setLoading(true);
        setError(null);

        try {
            const data = await getContractById(id);
            setContract(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!window.confirm(`Are you sure you want to delete "${contract.filename}"?`)) {
            return;
        }

        try {
            await deleteContract(id);
            navigate('/dashboard');
        } catch (err) {
            alert(`Error deleting contract: ${err.message}`);
        }
    };

    const handleEmailReport = async () => {
        setEmailLoading(true);
        setEmailError(null);
        setEmailSuccess(false);

        try {
            await emailContractReport(id);
            setEmailSuccess(true);

            // Clear success message after 5 seconds
            setTimeout(() => {
                setEmailSuccess(false);
            }, 5000);
        } catch (err) {
            setEmailError(err.message);

            // Clear error message after 5 seconds
            setTimeout(() => {
                setEmailError(null);
            }, 5000);
        } finally {
            setEmailLoading(false);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="page-content">
                <div className="loading-container">
                    <div className="loader"></div>
                    <p>Loading contract details...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="page-content">
                <div className="error-message">
                    <h3>Error Loading Contract</h3>
                    <p>{error}</p>
                    <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
                </div>
            </div>
        );
    }

    if (!contract) {
        return (
            <div className="page-content">
                <div className="error-message">
                    <h3>Contract Not Found</h3>
                    <p>The requested contract could not be found.</p>
                    <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
                </div>
            </div>
        );
    }

    return (
        <div className="page-content">
            <div className="breadcrumb">
                <a onClick={() => navigate('/dashboard')}>← Back to Dashboard</a>
            </div>

            <div className="contract-detail-header">
                <div>
                    <h1>📄 {contract.filename}</h1>
                    <div className="contract-meta-detail">
                        <span><strong>Uploaded:</strong> {formatDate(contract.upload_date)}</span>
                        {contract.renewal_date && (
                            <span><strong>Renewal:</strong> {formatDate(contract.renewal_date)}</span>
                        )}
                    </div>
                    {user && (
                        <p className="email-info">
                            📧 Reports will be sent to: <strong>{user.email}</strong>
                        </p>
                    )}
                </div>
                <div className="action-buttons-group">
                    <button
                        className="email-btn"
                        onClick={handleEmailReport}
                        disabled={emailLoading}
                    >
                        {emailLoading ? '📧 Sending...' : '📧 Email Report (PDF)'}
                    </button>
                    <button className="delete-btn" onClick={handleDelete}>
                        🗑️ Delete Contract
                    </button>
                </div>
            </div>

            {/* Email Status Messages */}
            {emailSuccess && (
                <div className="success-message">
                    ✅ Report sent successfully to your email!
                </div>
            )}
            {emailError && (
                <div className="error-message">
                    ⚠️ {emailError}
                </div>
            )}

            <AnalysisDisplay result={contract.analysis} />

            <div className="contract-text-section">
                <h3>📝 Original Contract Text</h3>
                <div className="contract-text-box">
                    {contract.contract_text}
                </div>
            </div>
        </div>
    );
}

export default ContractDetailPage;
