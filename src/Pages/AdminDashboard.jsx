import React from 'react';
import Charts from './Charts';
import UsersList from './UsersList';

const AdminDashboard = () => {
  return (
    <div>
      <h1>Панель обычного админа</h1>
      <Charts />
      <UsersList />
    </div>
  );
};

export default AdminDashboard;
