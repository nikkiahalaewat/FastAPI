
import { useEffect, useState } from "react";
import {
    Search,
    Plus,
    Pencil,
    Trash2,
    Users as UsersIcon,
    X,
    Save
} from "lucide-react";

import api from "../services/api";
import "./users.css";

function Users() {

    // 1. Store users fetched from the database
    const [users, setUsers] = useState([]);

    // 2. Page states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");

    // 3. Modal states
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUserId, setEditingUserId] = useState(null);

    // 4. Form state (shared by Add and Edit)
    const [userForm, setUserForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "user"
    });

    // 5. Submission states
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    // ----------------------------------
    // GET: Fetch all users
    // ----------------------------------

    async function fetchUsers() {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/users");

            setUsers(response.data);

        } catch (err) {
            console.error("Fetch users error:", err);
            setError(
                err.response?.data?.detail || "Unable to load users."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    // ----------------------------------
    // Handle form input changes
    // ----------------------------------

    function handleChange(event) {
        const { name, value } = event.target;

        setUserForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    // ----------------------------------
    // Open Add User modal
    // ----------------------------------

    function openAddModal() {
        setEditingUserId(null);

        setUserForm({
            name: "",
            email: "",
            password: "",
            role: "user"
        });

        setFormError("");
        setIsModalOpen(true);
    }

    // ----------------------------------
    // Open Edit User modal
    // ----------------------------------

    function openEditModal(user) {
        setEditingUserId(user.user_id);

        setUserForm({
            name: user.name,
            email: user.email,
            password: "",
            role: user.role
        });

        setFormError("");
        setIsModalOpen(true);
    }

    // ----------------------------------
    // POST / PUT: Save user
    // ----------------------------------

    async function handleSubmit(event) {
        event.preventDefault();

        setFormError("");
        setSuccessMessage("");

        if (
            !userForm.name.trim() ||
            !userForm.email.trim() ||
            !userForm.role.trim()
        ) {
            setFormError("Please fill all required fields.");
            return;
        }

        // Password is required only when adding a new user
        if (editingUserId === null && !userForm.password.trim()) {
            setFormError("Please enter a password for the new user.");
            return;
        }

        const payload = {
            name: userForm.name.trim(),
            email: userForm.email.trim(),
            role: userForm.role
        };

        // Send password only when creating a user
        if (editingUserId === null) {
            payload.password = userForm.password;
        }

        try {
            setSaving(true);

            if (editingUserId !== null) {

                // PUT: Update existing user
                await api.put(
                    `/users/${editingUserId}`,
                    payload
                );

                setSuccessMessage("User updated successfully.");

            } else {

                // POST: Create new user
                await api.post("/users", payload);

                setSuccessMessage("User created successfully.");
            }

            setIsModalOpen(false);
            await fetchUsers();

        } 
catch (err) {
    console.error("Save user error:", err);

    const detail = err.response?.data?.detail;

    let message = "Unable to save user.";

    if (Array.isArray(detail)) {
        message = detail.map((item) => {
            return `${item.loc?.join(".")}: ${item.msg}`;
        }).join("\n");
    } else if (typeof detail === "string") {
        message = detail;
    }

    setFormError(message);

} finally {
    setSaving(false);
}

    }

    // ----------------------------------
    // DELETE: Remove user
    // ----------------------------------

    async function handleDelete(userId) {

        const confirmed = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmed) return;

        setError("");
        setSuccessMessage("");

        try {
            await api.delete(`/users/${userId}`);

            setSuccessMessage("User deleted successfully.");

            await fetchUsers();

        } catch (err) {
    console.error("Delete user error:", err);
    console.log("Status:", err.response?.status);
    console.log("Response:", err.response?.data);

    const detail = err.response?.data?.detail;

    setError(
        typeof detail === "string"
            ? detail
            : "Unable to delete user. Check the browser console."
    );
}
    }

    // ----------------------------------
    // Search and filter users
    // ----------------------------------

    const filteredUsers = users.filter((user) =>
        `${user.name} ${user.email} ${user.role}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    // ----------------------------------
    // UI
    // ----------------------------------

    return (
        <div className="users-page">

            {/* Page Header */}
            <div className="users-header">
                <div>
                    <h1>User Management</h1>
                    <p>Manage and monitor your Knowledge Base users.</p>
                </div>

                <button
                    className="add-user-btn"
                    onClick={openAddModal}
                >
                    <Plus size={18} />
                    Add User
                </button>
            </div>

            {/* Summary */}
            <div className="users-summary">
                <div className="summary-icon">
                    <UsersIcon size={25} />
                </div>

                <div>
                    <p>Total Users</p>
                    <h2>{users.length}</h2>
                </div>
            </div>

            {/* Success Message */}
            {successMessage && (
                <p className="users-success">
                    {successMessage}
                </p>
            )}

            {/* Error Message */}
            {error && (
                <p className="users-error">
                    {error}
                </p>
            )}

            {/* Users Table */}
            <div className="users-card">

                <div className="users-toolbar">
                    <div>
                        <h2>All Users</h2>
                        <p>View and manage registered users.</p>
                    </div>

                    <div className="users-search">
                        <Search size={18} />

                        <input
                            type="text"
                            placeholder="Search users..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {loading ? (
                    <p className="users-message">
                        Loading users...
                    </p>
                ) : (
                    <div className="table-wrapper">
                        <table className="users-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>User</th>
                                    <th>Email Address</th>
                                    <th>Role</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredUsers.map((user) => (

                                    <tr key={user.user_id}>

                                        <td>#{user.user_id}</td>

                                        <td>
                                            <div className="user-name-cell">

                                                <div className="user-avatar">
                                                    {user.name?.charAt(0).toUpperCase()}
                                                </div>

                                                <strong>{user.name}</strong>

                                            </div>
                                        </td>

                                        <td>{user.email}</td>

                                        <td>
                                            <span
                                                className={`role-badge ${(user.role || "user").toLowerCase()}`}
                                            >
                                                {user.role}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="user-actions">

                                                <button
                                                    title="Edit user"
                                                    onClick={() => openEditModal(user)}
                                                >
                                                    <Pencil size={17} />
                                                </button>

                                                <button
                                                    title="Delete user"
                                                    onClick={() => handleDelete(user.user_id)}
                                                >
                                                    <Trash2 size={17} />
                                                </button>

                                            </div>
                                        </td>

                                    </tr>

                                ))}

                                {filteredUsers.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="empty-users">
                                            No users found.
                                        </td>
                                    </tr>
                                )}

                            </tbody>
                        </table>
                    </div>
                )}

            </div>

            {/* Add / Edit User Modal */}
            {isModalOpen && (

                <div className="user-modal-overlay">

                    <div className="user-modal">

                        <div className="user-modal-header">

                            <div>
                                <h2>
                                    {editingUserId !== null
                                        ? "Edit User"
                                        : "Add New User"}
                                </h2>

                                <p>Enter user information below.</p>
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

                            <div className="user-form-group">
                                <label>Full Name</label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter full name"
                                    value={userForm.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="user-form-group">
                                <label>Email Address</label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter email address"
                                    value={userForm.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {editingUserId === null && (
                                <div className="user-form-group">
                                    <label>Password</label>

                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="Enter password"
                                        value={userForm.password}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            )}

                            <div className="user-form-group">
                                <label>User Role</label>

                                <select
                                    name="role"
                                    value={userForm.role}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="user">User</option>
                                    <option value="admin">Admin</option>
                                    <option value="editor">Editor</option>
                                    <option value="viewer">Viewer</option>
                                </select>
                            </div>

                            {formError && (
                                <p className="users-error">
                                    {formError}
                                </p>
                            )}

                            <div className="user-modal-actions">

                                <button
                                    type="button"
                                    className="user-cancel-btn"
                                    onClick={() => setIsModalOpen(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="user-save-btn"
                                    disabled={saving}
                                >
                                    <Save size={17} />

                                    {saving
                                        ? "Saving..."
                                        : editingUserId !== null
                                            ? "Update User"
                                            : "Save User"}
                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>
    );
}

export default Users;
