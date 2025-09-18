import React from 'react';
   import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
   import Layout from './components/Layout.jsx';
   import Dashboard from './pages/Dashboard.jsx';
  import EmployeeList from './pages/EmployeeList.jsx';
  import AddEmployee from './pages/AddEmployee.jsx';
  import EditEmployee from './pages/EditEmployee.jsx';
  import EmployeeDetail from './pages/EmployeeDetail.jsx';
   function App() {
     return (
       <Router>
         <Layout>
           <Routes>
             <Route path="/" element={<Dashboard />} />
             <Route path="/employees" element={<EmployeeList />} />
             <Route path="/employees/add" element={<AddEmployee />} />
             <Route path="/employees/edit/:id" element={<EditEmployee />} />
             <Route path="/employees/:id" element={<EmployeeDetail />} />
           </Routes>
         </Layout>
       </Router>
     );
   }

   export default App;