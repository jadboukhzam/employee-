import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Header from "./components/header";
import EmployeeForm from "./components/employeeform";
import EmployeeTable from "./components/table";

export interface Employee {
  _id?: string;
  name: string;
  position: string;
  department: string;
  salary: number;
}

export default function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [form, setForm] = useState<{name: string; position: string; department: string; salary: string}>({
    name: "",
    position: "",
    department: "",
    salary: ""
  });
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [searchId, setSearchId] = useState<string>("");
  

  const [filters, setFilters] = useState({
    department: "",
    position: "",
    minSalary: "",
    maxSalary: ""
  });
  
 
  const departments = [...new Set(employees.map(e => e.department).filter(Boolean))];
  const positions = [...new Set(employees.map(e => e.position).filter(Boolean))];
  
  
  const filteredEmployees = employees.filter(emp => {
    if (filters.department && emp.department !== filters.department) return false;
    if (filters.position && emp.position !== filters.position) return false;
    if (filters.minSalary && emp.salary < Number(filters.minSalary)) return false;
    if (filters.maxSalary && emp.salary > Number(filters.maxSalary)) return false;
    return true;
  });

  const fetchEmployees = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/employees");
      setEmployees(res.data);
    } catch (err) {
      console.error("Error fetching employees:", err);
    }
  }, []);

  useEffect(() => {
  
    const loadData = async () => {
      await fetchEmployees();
    };
    loadData();
  }, [fetchEmployees]);

  const handleSearch = async () => {
    if (!searchId.trim()) {
      fetchEmployees();
      return;
    }
    try {
      const res = await axios.get(`http://localhost:3000/api/employees/${searchId}`);
      setEmployees([res.data]);
    } catch (err) {
      console.error("Error searching employee:", err);
      alert("Employee not found");
      fetchEmployees();
    }
  };

  const handleSubmit = async () => {
    if (!form.name || !form.position || !form.department || !form.salary) {
      alert("Please fill in all fields");
      return;
    }

    const employeeData = {
      name: form.name,
      position: form.position,
      department: form.department,
      salary: Number(form.salary)
    };

    try {
      if (editIndex !== null) {
        const empId = employees[editIndex]._id;
        await axios.put(`http://localhost:3000/api/employees/${empId}`, employeeData);
      } else {
        await axios.post("http://localhost:3000/api/employees", employeeData);
      }
      fetchEmployees();
      setForm({ name: "", position: "", department: "", salary: "" });
      setEditIndex(null);
    } catch (err) {
      console.error("Error saving employee:", err);
      alert("Error saving employee. Please try again.");
    }
  };

  const handleEdit = (index: number) => {
    const emp = employees[index];
    setForm({ 
      name: emp.name, 
      position: emp.position, 
      department: emp.department, 
      salary: String(emp.salary) 
    });
    setEditIndex(index);
  };

  const handleDelete = async (index: number) => {
    try {
      const empId = employees[index]._id;
      if (empId) {
        await axios.delete(`http://localhost:3000/api/employees/${empId}`);
        fetchEmployees();
      }
    } catch (err) {
      console.error("Error deleting employee:", err);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({ department: "", position: "", minSalary: "", maxSalary: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <Header />

        <EmployeeForm
          form={form}
          setForm={setForm}
          handleSubmit={handleSubmit}
          editIndex={editIndex}
          searchId={searchId}
          setSearchId={setSearchId}
          handleSearch={handleSearch}
          filters={filters}
          handleFilterChange={handleFilterChange}
          clearFilters={clearFilters}
          departments={departments}
          positions={positions}
        />

        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white text-lg font-semibold">
              Employees ({filteredEmployees.length})
            </h2>
            {(filters.department || filters.position || filters.minSalary || filters.maxSalary) && (
              <button
                onClick={clearFilters}
                className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear Filters
              </button>
            )}
          </div>
          <EmployeeTable
            employees={filteredEmployees}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
          />
        </div>
      </div>
    </div>
  );
}