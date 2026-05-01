interface Props {
  form: { name: string; position: string; department: string; salary: string };
  setForm: (form: { name: string; position: string; department: string; salary: string }) => void;
  handleSubmit: () => void;
  editIndex: number | null;
  searchId: string;
  setSearchId: (id: string) => void;
  handleSearch: () => void;
  filters: { department: string; position: string; minSalary: string; maxSalary: string };
  handleFilterChange: (key: string, value: string) => void;
  clearFilters: () => void;
  departments: string[];
  positions: string[];
}

export default function EmployeeForm({ 
  form, setForm, handleSubmit, editIndex, 
  searchId, setSearchId, handleSearch,
  filters, handleFilterChange, departments, positions 
}: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="space-y-4">
     
      <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 mb-4 flex gap-2 flex-wrap">
        <input
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          placeholder="Search by ID..."
          className="border border-white/30 bg-white/10 text-white placeholder-gray-400 p-2 rounded flex-1 min-w-[150px]"
        />
        <button
          onClick={handleSearch}
          className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-2 rounded hover:from-emerald-600 hover:to-teal-700 transition-all"
        >
          Search
        </button>
      </div>

      <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          <span className="text-white font-medium">Filters</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <select
            value={filters.department}
            onChange={(e) => handleFilterChange("department", e.target.value)}
            className="bg-white/10 border border-white/20 text-white p-2 rounded"
          >
            <option value="" className="text-gray-800">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept} className="text-gray-800">{dept}</option>
            ))}
          </select>
          <select
            value={filters.position}
            onChange={(e) => handleFilterChange("position", e.target.value)}
            className="bg-white/10 border border-white/20 text-white p-2 rounded"
          >
            <option value="" className="text-gray-800">All Positions</option>
            {positions.map(pos => (
              <option key={pos} value={pos} className="text-gray-800">{pos}</option>
            ))}
          </select>
          <input
            value={filters.minSalary}
            onChange={(e) => handleFilterChange("minSalary", e.target.value)}
            placeholder="Min Salary"
            type="number"
            className="bg-white/10 border border-white/20 text-white placeholder-gray-400 p-2 rounded"
          />
          <input
            value={filters.maxSalary}
            onChange={(e) => handleFilterChange("maxSalary", e.target.value)}
            placeholder="Max Salary"
            type="number"
            className="bg-white/10 border border-white/20 text-white placeholder-gray-400 p-2 rounded"
          />
        </div>
      </div>

      
      <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/20 mb-6 grid grid-cols-1 md:grid-cols-5 gap-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="bg-white/10 border border-white/30 text-white placeholder-gray-400 p-2 rounded"
        />
        <input
          name="position"
          value={form.position}
          onChange={handleChange}
          placeholder="Position"
          className="bg-white/10 border border-white/30 text-white placeholder-gray-400 p-2 rounded"
        />
        <input
          name="department"
          value={form.department}
          onChange={handleChange}
          placeholder="Department"
          className="bg-white/10 border border-white/30 text-white placeholder-gray-400 p-2 rounded"
        />
        <input
          name="salary"
          value={form.salary}
          onChange={handleChange}
          placeholder="Salary"
          type="number"
          className="bg-white/10 border border-white/30 text-white placeholder-gray-400 p-2 rounded"
        />

        <button
          onClick={handleSubmit}
          className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded p-2 hover:from-blue-600 hover:to-indigo-700 transition-all font-medium"
        >
          {editIndex !== null ? "Update" : "Add Employee"}
        </button>
      </div>
    </div>
  );
}