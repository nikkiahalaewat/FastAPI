
import { useState } from "react";
import api from "../services/api";
import "./Category.css";

function Category() {

    const [category_name, setCategory_name] = useState("");
    const [category_description, setCategory_description] = useState("");

    function handleSubmit(event) {
        event.preventDefault();

        if (!category_name.trim() || !category_description.trim()) {
            alert("Please fill all fields");
            return;
        }

        console.log("Category Name:", category_name);
        console.log("Category Description:", category_description);

        alert("Category form submitted successfully!");
    }

    function handleCancel() {
        setCategory_name("");
        setCategory_description("");
    }

    return (
        <div className="category-page">

            <div className="category-header">
                <div>
                    <p className="breadcrumb">Dashboard / Categories</p>
                    <h1>Add New Category</h1>
                    <p className="page-description">
                        Create a category to organize your knowledge base documents.
                    </p>
                </div>
            </div>

            <div className="category-form-card">

                <div className="form-heading">
                    <h2>Category Information</h2>
                    <p>Enter the details for your new category.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Category Name</label>
                        <input
                            type="text"
                            placeholder="e.g. Human Resources"
                            value={category_name}
                            onChange={(e) => setCategory_name(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Category Description</label>
                        <textarea
                            placeholder="Describe the purpose of this category..."
                            rows="5"
                            value={category_description}
                            onChange={(e) => setCategory_description(e.target.value)}
                            required
                        />
                    </div>

                    <div className="category-form-actions">

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-category-btn"
                        >
                            Save Category
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}

export default Category;
