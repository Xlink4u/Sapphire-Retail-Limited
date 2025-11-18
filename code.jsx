    import React, { useState } from 'react';
    import Table from '../components/Table';
    import Form from '../components/Form';

    const EmployeeData = () => {
      const [employees, setEmployees] = useState([
        { id: 1, name: 'John Doe', position: 'Manager', department: 'Sales' },
        { id: 2, name: 'Jane Smith', position: 'Clerk', department: 'HR' },
      ]);

      const headers = ['ID', 'Name', 'Position', 'Department'];
      const formFields = [
        { name: 'name', label: 'Name', required: true },
        { name: 'position', label: 'Position', required: true },
        { name: 'department', label: 'Department', required: true },
      ];

      const handleAddEmployee = (data) => {
        setEmployees([...employees, { id: employees.length + 1, ...data }]);
      };

      return (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800">Employee Data</h2>
          <Form fields={formFields} onSubmit={handleAddEmployee} submitLabel="Add Employee" />
          <Table headers={headers} data={employees} />
        </div>
      );
    };

    export default EmployeeData;
    