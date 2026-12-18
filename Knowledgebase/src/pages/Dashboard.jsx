
import {
    Files,
    Folder,
    Clock
} from "lucide-react";

import StatCard from "../components/StatCard";

function Dashboard() {
    return (
        <main className="main-content">

            <h1>Dashboard</h1>
            <p>Welcome to your Knowledge Base</p>

            <div className="stats-container">

                <StatCard
                    title="Total Documents"
                    value="120"
                    icon={Files}
                    color="blue"
                />

                <StatCard
                    title="Categories"
                    value="8"
                    icon={Folder}
                    color="green"
                />

                <StatCard
                    title="Pending Processing"
                    value="5"
                    icon={Clock}
                    color="orange"
                />

            </div>

        </main>
    );
}

export default Dashboard;
