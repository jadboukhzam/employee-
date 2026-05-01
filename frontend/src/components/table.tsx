interface Employee {
  _id?: string;
  name: string;
  position: string;
  department: string;
  salary: number;
}

interface Props {
  employees: Employee[];
  handleEdit: (index: number) => void;
  handleDelete: (index: number) => void;
}

export default function EmployeeTable({ employees, handleEdit, handleDelete }: Props) {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20">
            <tr>
              <th className="p-4 text-white/80 font-medium">Name</th>
              <th className="p-4 text-white/80 font-medium">Position</th>
              <th className="p-4 text-white/80 font-medium">Department</th>
              <th className="p-4 text-white/80 font-medium">Salary</th>
              <th className="p-4 text-white/80 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-8 text-center text-white/50">
                  No employees found
                </td>
              </tr>
            ) : (
              employees.map((emp, index) => (
                <tr key={index} className="border-t border-white/10 hover:bg-white/5 transition-colors">
                  <td className="p-4 text-white font-medium">{emp.name}</td>
                  <td className="p-4 text-white/70">
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">
                      {emp.position}
                    </span>
                  </td>
                  <td className="p-4 text-white/70">{emp.department}</td>
                  <td className="p-4 text-emerald-400 font-semibold">${emp.salary.toLocaleString()}</td>

                  <td className="p-4 space-x-2">
                    <button
                      onClick={() => handleEdit(index)}
                      className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-3 py-1.5 rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all text-sm font-medium"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(index)}
                      className="bg-gradient-to-r from-rose-500 to-red-600 text-white px-3 py-1.5 rounded-lg hover:from-rose-600 hover:to-red-700 transition-all text-sm font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}