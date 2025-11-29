import { useState } from 'react';
import { saveContract } from '../services/api';

function SaveContractDialog({ contractText, analysisResult, onClose, onSave }) {
    const [filename, setFilename] = useState('');
    const [renewalDate, setRenewalDate] = useState('');
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);

    const handleSave = async (e) => {
        e.preventDefault();

        if (!filename.trim()) {
            setError('Please provide a contract name');
            return;
        }

        setSaving(true);
        setError(null);

        try {
            const contractData = {
                filename: filename.trim(),
                contract_text: contractText,
                analysis: analysisResult,
                renewal_date: renewalDate || null
            };

            await saveContract(contractData);
            onSave();
        } catch (err) {
            setError(err.message);
            setSaving(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>💾 Save Contract</h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>

                <form onSubmit={handleSave}>
                    <div className="form-group">
                        <label htmlFor="filename">
                            Contract Name <span className="required">*</span>
                        </label>
                        <input
                            type="text"
                            id="filename"
                            value={filename}
                            onChange={(e) => setFilename(e.target.value)}
                            placeholder="e.g., Employment Contract - John Doe"
                            required
                            disabled={saving}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="renewalDate">
                            Renewal Date (Optional)
                        </label>
                        <input
                            type="date"
                            id="renewalDate"
                            value={renewalDate}
                            onChange={(e) => setRenewalDate(e.target.value)}
                            min={new Date().toISOString().split('T')[0]}
                            disabled={saving}
                        />
                        <small>Set a renewal date to track contract renewals</small>
                    </div>

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <div className="modal-actions">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            className="btn-secondary"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="btn-primary"
                        >
                            {saving ? 'Saving...' : 'Save Contract'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default SaveContractDialog;
