import React from 'react';
import { AuthProvider, useAuth } from '../context/AuthContext';
import { AuthComponent } from './AuthComponent';
import { CrudComponent } from './CrudComponent';
import { DashboardProps } from '../types';

function DashboardContent({ isPublicView = false }: DashboardProps) {
  const { user } = useAuth();

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Retool Dashboard</h1>
        {!isPublicView && <AuthComponent />}
      </header>
      
      <main className="dashboard-main">
        {isPublicView ? (
          <div className="public-view">
            <div className="public-notice">
              <p>🔒 This is a public view of the dashboard. Login to manage data.</p>
            </div>
            <CrudComponent isPublicView={true} />
          </div>
        ) : (
          <>
            {user ? (
              <div className="authenticated-view">
                <div className="welcome-banner">
                  <h2>Welcome back, {user.username}!</h2>
                  <p>Manage your dashboard items below.</p>
                </div>
                <CrudComponent isPublicView={false} />
              </div>
            ) : (
              <div className="unauthenticated-view">
                <div className="login-prompt">
                  <h2>Dashboard Management</h2>
                  <p>Please login to manage dashboard items, or view in public mode.</p>
                  <CrudComponent isPublicView={true} />
                </div>
              </div>
            )}
          </>
        )}
      </main>
      
      <footer className="dashboard-footer">
        <p>Retool Custom Dashboard Component v1.0</p>
      </footer>
    </div>
  );
}

export function Dashboard({ isPublicView = false }: DashboardProps) {
  return (
    <AuthProvider>
      <DashboardContent isPublicView={isPublicView} />
    </AuthProvider>
  );
}