import DatabaseStatus from "./components/DatabaseStatus";
import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import DocumentUpload from "./components/DocumentUpload";
import Users from "./components/Users";
import "./App.css";

import CategoryDashboard from "./components/CategoryDashboard";

function App() {
    return (
        
        <BrowserRouter>
        
       

            <div className="app-container">

                <Sidebar />

                <Routes>
                    <Route
                        path="/"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/documents"
                        element={<main className="main-content"><h2>All Documents</h2></main>}
                    />

                    <Route
                        path="/categories"
                        element={<main className="main-content"><CategoryDashboard /></main>}
                    />

                    <Route
                        path="/upload"
                        element={<main className="main-content"><DocumentUpload /><h2>Document Upload</h2></main>}
                    />

                    <Route
                        path="/assistant"
                        element={<main className="main-content"><h2>AI Assistant</h2></main>}
                    />

                    <Route
                        path="/settings"
                        element={<main className="main-content"><h2>Settings</h2></main>}
                    />
                     <Route
                    path="/users"
                    element={<main className="main-content"><Users /></main>}
                />
                </Routes>
               

            </div>
        </BrowserRouter>
    );
}

export default App;
