import { useState, useRef } from 'react';
import { uploadContractFile } from '../services/api';

function ContractUpload({ contractText, setContractText, onAnalyze, error }) {
    const [uploading, setUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = async (file) => {
        setUploading(true);
        try {
            const result = await uploadContractFile(file);
            setContractText(result.text);
        } catch (err) {
            console.error(err);
            alert(err.message || "Failed to upload file");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="upload-section">
            <div className="upload-header">
                <h2>📤 Upload Contract</h2>
                <p>Upload a PDF, Word doc, or image, or paste text below</p>
            </div>

            <div
                className={`upload-area ${dragActive ? 'drag-active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current.click()}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    className="file-input"
                    onChange={handleChange}
                    accept=".pdf,.docx,.doc,.txt,.png,.jpg,.jpeg"
                    style={{ display: 'none' }}
                />

                {uploading ? (
                    <div className="upload-status">
                        <div className="spinner-small"></div>
                        <p>Extracting text from file...</p>
                    </div>
                ) : (
                    <div className="upload-placeholder">
                        <span className="upload-icon">📄</span>
                        <p><strong>Click to upload</strong> or drag and drop</p>
                        <span className="file-types">PDF, DOCX, TXT, PNG, JPG</span>
                    </div>
                )}
            </div>

            <div className="divider">
                <span>OR PASTE TEXT</span>
            </div>

            <div className="text-input-area">
                <textarea
                    className="contract-input"
                    placeholder="Paste your contract text here..."
                    value={contractText}
                    onChange={(e) => setContractText(e.target.value)}
                    disabled={uploading}
                />
            </div>

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            <button
                className="analyze-btn"
                onClick={() => onAnalyze(contractText)}
                disabled={!contractText || contractText.length < 50 || uploading}
            >
                {uploading ? 'Processing File...' : '🔍 Analyze Contract'}
            </button>

            {contractText && contractText.length < 50 && (
                <p className="hint-text">Please provide at least 50 characters for analysis.</p>
            )}
        </div>
    );
}

export default ContractUpload;
