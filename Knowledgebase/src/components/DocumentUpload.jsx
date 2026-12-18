
import { useState } from "react";

function DocumentUpload() {

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [file, setFile] = useState(null);

    function handleSubmit(event) {
        event.preventDefault();

        if (!title || !category || !file) {
            alert("Please fill all fields");
            return;
        }

        alert("Document form submitted successfully!");

        console.log("Title:", title);
        console.log("Category:", category);
        console.log("File:", file.name);
    }

    return (
        <div className="document-upload">

            <h2>Upload New Document</h2>

            <form onSubmit={handleSubmit}>

                <label>Document Title</label>

                <input
                    type="text"
                    value={title}
                    onChange={(event) =>
                        setTitle(event.target.value)
                    }
                    placeholder="Enter document title"
                />

                <label>Category</label>

                <select
                    value={category}
                    onChange={(event) =>
                        setCategory(event.target.value)
                    }
                >
                    <option value="">Select Category</option>
                    <option value="Technical">Technical</option>
                    <option value="Business">Business</option>
                    <option value="Project">Project</option>
                </select>

                <label>Select Document</label>

                <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(event) =>
                        setFile(event.target.files[0])
                    }
                />

                <button type="submit">
                    Upload Document
                </button>

            </form>

        </div>
    );
}

export default DocumentUpload;
