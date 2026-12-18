
import { useEffect, useState } from "react";
import {
    Search, Plus, Pencil, Trash2, Folder,
    X, Save
} from "lucide-react";

import api from "../services/api";
import "./Category.css";

function CategoryDashboard() {
    const [categories, setCategories] = useState([]);
    const [categoryName, setCategoryName] = useState("");
    const [categoryDescription, setCategoryDescription] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategoryId, setEditingCategoryId] = useState(null);
    const [saving, setSaving] = useState(false);

    async function fetchCategories() {
        try {
            setLoading(true);
            const response = await api.get("/categories");
            setCategories(response.data);
            setError("");
        } catch (err) {
            console.error(err);
            setError("Unable to load categories.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCategories();
    }, []);

    const filteredCategories = categories.filter((category) =>
        `${category.category_name} ${category.description || ""}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    function openAddModal() {
        setEditingCategoryId(null);
        setCategoryName("");
        setCategoryDescription("");
        setIsModalOpen(true);
    }

    function openEditModal(category) {
        setEditingCategoryId(category.category_id);
        setCategoryName(category.category_name);
        setCategoryDescription(category.description || "");
        setIsModalOpen(true);
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!categoryName.trim() || !categoryDescription.trim()) {
            alert("Please fill all fields.");
            return;
        }

        const payload = {
            category_name: categoryName.trim(),
            description: categoryDescription.trim()
        };

        try {
            setSaving(true);

            if (editingCategoryId !== null) {
                await api.put(`/categories/${editingCategoryId}`, payload);
            } else {
                await api.post("/categories", payload);
            }

            setIsModalOpen(false);
            await fetchCategories();
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.detail || "Unable to save category.");
        } finally {
            setSaving(false);
        }
    }

    async function handleDelete(categoryId) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this category?"
        );

        if (!confirmed) return;

        try {
            await api.delete(`/categories/${categoryId}`);
            await fetchCategories();
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.detail || "Unable to delete category.");
        }
    }

    return (
        <div className="category-page">

            <div className="category-header">
                <div>
                    <h1>Category Management</h1>
                    <p>Organize and manage your Knowledge Base categories.</p>
                </div>

                <button className="add-category-btn" onClick={openAddModal}>
                    <Plus size={18} />
                    Add Category
                </button>
            </div>

            <div className="category-summary">
                <div className="summary-icon">
                    <Folder size={25} />
                </div>
                <div>
                    <p>Total Categories</p>
                    <h2>{categories.length}</h2>
                </div>
            </div>

            <div className="category-card">

                <div className="category-toolbar">
                    <div>
                        <h2>All Categories</h2>
                        <p>View and manage your document categories.</p>
                    </div>

                    <div className="category-search">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search categories..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {loading ? (
                    <p className="category-message">Loading categories...</p>
                ) : error ? (
                    <p className="category-error">{error}</p>
                ) : (
                    <div className="category-table-wrapper">
                        <table className="category-table">
                            <thead>
                                <tr>
                                    <th>Category</th>
                                    <th>Description</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredCategories.map((category) => (
                                    <tr key={category.category_id}>
                                        <td>
                                            <div className="category-name-cell">
                                                <div className="category-icon">
                                                    <Folder size={18} />
                                                </div>
                                                <strong>{category.category_name}</strong>
                                            </div>
                                        </td>

                                        <td>
                                            {category.description || "No description"}
                                        </td>

                                        <td>
                                            <div className="category-row-actions">
                                                <button
                                                    title="Edit category"
                                                    onClick={() => openEditModal(category)}
                                                >
                                                    <Pencil size={17} />
                                                </button>

                                                <button
                                                    title="Delete category"
                                                    onClick={() => handleDelete(category.category_id)}
                                                >
                                                    <Trash2 size={17} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {filteredCategories.length === 0 && (
                                    <tr>
                                        <td colSpan="3" className="empty-categories">
                                            No categories found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {isModalOpen && (
                <div className="category-modal-overlay">
                    <div className="category-modal">

                        <div className="category-modal-header">
                            <div>
                                <h2>
                                    {editingCategoryId !== null
                                        ? "Edit Category"
                                        : "Add New Category"}
                                </h2>
                                <p>Enter category information below.</p>
                            </div>

                            <button
                                type="button"
                                className="modal-close-btn"
                                onClick={() => setIsModalOpen(false)}
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="category-form-group">
                                <label>Category Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Human Resources"
                                    value={categoryName}
                                    onChange={(e) => setCategoryName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="category-form-group">
                                <label>Description</label>
                                <textarea
                                    placeholder="Describe this category..."
                                    rows="5"
                                    value={categoryDescription}
                                    onChange={(e) => setCategoryDescription(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="category-modal-actions">
                                <button
                                    type="button"
                                    className="category-cancel-btn"
                                    onClick={() => setIsModalOpen(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="category-save-btn"
                                    disabled={saving}
                                >
                                    <Save size={17} />
                                    {saving ? "Saving..." : "Save Category"}
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}

export default CategoryDashboard;
