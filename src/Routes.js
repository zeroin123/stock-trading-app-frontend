import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { DashboardPage } from './dashboard/index.js';
const routes = [{
    path: '/',
    Component:DashboardPage,
    exact: true
}]

export const RouteMap = () => (
    <Router>
        <Routes>
            {routes.map(({path, Component}) => (
                <Route
                    key={path}
                    path={path}
                    element={<Component/>}
                >
                </Route>
            ))}
        </Routes>
    </Router>
)