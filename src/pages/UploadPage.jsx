import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ContractUpload from '../components/ContractUpload';
import AnalysisDisplay from '../components/AnalysisDisplay';
import SaveContractDialog from '../components/SaveContractDialog';
import { analyzeContract } from '../services/api';

function UploadPage() {
    const [contractText, setContractText] = useState('');
    const [analysisResult, setAnalysisResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showSaveDialog, setShowSaveDialog] = useState(false);
    const navigate = useNavigate();

    const handleAnalyze = async (text) => {
        setLoading(true);
        setError(null);
        setAnalysisResult(null);

        try {
            const result = await analyzeContract(text);
            setAnalysisResult(result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setContractText('');
        setAnalysisResult(null);
        setError(null);
    };

    const handleSaveComplete = () => {
        setShowSaveDialog(false);
        // Redirect to dashboard
        navigate('/dashboard');
    };

    return (
        <div className="page-content">
            {!analysisResult && !loading && (
                <ContractUpload
                    contractText={contractText}
                    setContractText={setContractText}
                    onAnalyze={handleAnalyze}
                    error={error}
                />
            )}

            {loading && (
                <div className="loading-container">
                    <div className="loader"></div>
                    <h2>Analyzing Your Contract...</h2>
                    <p>Our AI is carefully reviewing every clause</p>
                </div>
            )}

            {analysisResult && !loading && (
                <>
                    <div className="action-buttons">
                        <button className="reset-btn" onClick={handleReset}>
                            ← Analyze Another Contract
                        </button>
                        <button className="save-btn" onClick={() => setShowSaveDialog(true)}>
                            💾 Save Contract
                        </button>
                    </div>
                    <AnalysisDisplay result={analysisResult} />
                </>
            )}

            {showSaveDialog && (
                <SaveContractDialog
                    contractText={contractText}
                    analysisResult={analysisResult}
                    onClose={() => setShowSaveDialog(false)}
                    onSave={handleSaveComplete}
                />
            )}
        </div>
    );
}

export default UploadPage;
