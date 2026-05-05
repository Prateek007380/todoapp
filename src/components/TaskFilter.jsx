function TaskFilter({ currentFilter, onFilterChange, taskCounts }) {
  const filters = [
    { id: 'all', label: 'All', icon: '◉' },
    { id: 'active', label: 'Active', icon: '◯' },
    { id: 'completed', label: 'Completed', icon: '✓' },
  ]

  return (
    <div className="task-filter">
      <div className="filter-stats">
        <div className="stat">
          <span className="stat-label">Total:</span>
          <span className="stat-value">{taskCounts.all}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Active:</span>
          <span className="stat-value">{taskCounts.active}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Completed:</span>
          <span className="stat-value">{taskCounts.completed}</span>
        </div>
      </div>

      <div className="filter-buttons">
        {filters.map((filter) => (
          <button
            key={filter.id}
            className={`filter-btn ${currentFilter === filter.id ? 'active' : ''}`}
            onClick={() => onFilterChange(filter.id)}
            title={`Show ${filter.label} tasks`}
            aria-pressed={currentFilter === filter.id}
          >
            <span className="filter-icon">{filter.icon}</span>
            <span className="filter-label">{filter.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default TaskFilter
