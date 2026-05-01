import emp from "../models/emp.js";

export const getEmployees = async (req, res) => {
    try {
        const emps = await emp.find();
        res.json(emps);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
export const createEmployee = async (req, res) => {
    const employee = new emp({
        name: req.body.name,
        position: req.body.position,
        department: req.body.department,
        salary: req.body.salary,
    });
    try {
        const newEmp = await employee.save();
        res.status(201).json(newEmp);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};
export const updateEmployee = async (req, res) => {
   try
{
    const updatedEmp = await emp.findByIdAndUpdate
    (req.params.id,
        req.body, 
        { new: true },
    );
    res.json(updatedEmp);
} catch (err) {
    res.status(400).json({ message: err.message });
}
};
export const deleteEmployee = async (req, res) => {
    try {
        await emp.findByIdAndDelete(req.params.id);
        res.json({ message: "Employee deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const searchEmployeeById = async (req, res) => {
    try {
        const employee = await emp.findById(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: "Employee not found" });
        }
        res.json(employee);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};