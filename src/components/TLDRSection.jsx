function TLDRSection({ tldr, summary }) {
    return (
        <div className="section tldr-section">
            <div className="section-header">
                <h3>⚡ TLDR (Too Long; Didn't Read)</h3>
            </div>
            <div className="section-content">
                <p className="tldr-text">{tldr}</p>

                <details className="summary-details">
                    <summary>Read Full Summary</summary>
                    <p className="summary-text">{summary}</p>
                </details>
            </div>
        </div>
    );
}

export default TLDRSection;
