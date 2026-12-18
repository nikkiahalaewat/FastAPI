
import { useState } from "react";

function DocumentSearch() {

    const [search, setSearch] = useState("");

    const documents = [
        "AI Architecture.pdf",
        "Project Requirements.docx",
        "API Documentation.pdf",
        "User Guide.pdf",
        "Database Design.pdf"
    ];

    const filteredDocuments = documents.filter((document) =>
        document.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div className="document-search">

            <h2>Recent Documents</h2>

            <input
                type="text"
                placeholder="Search documents..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />

            <ul>
                {filteredDocuments.map((document, index) => (
                    <li key={index}>{document}</li>
                ))}
            </ul>

            {filteredDocuments.length === 0 && (
                <p>No documents found.</p>
            )}

        </div>
    );
}

export default DocumentSearch;
