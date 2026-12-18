
function StatCard({ title, value, icon: Icon, color }) {
    return (
        <div className={`stat-card ${color}`}>
            <div className="stat-card-icon">
                <Icon size={26} />
            </div>

            <h3>{title}</h3>
            <h1>{value}</h1>
        </div>
    );
}

export default StatCard;
