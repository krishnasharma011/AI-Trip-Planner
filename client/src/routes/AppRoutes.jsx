
import { Routes, Route } from "react-router-dom";

import LandingPage from "../pages/LandingPage";
import DashboardPage from "../pages/DashboardPage";
import CreateTripPage from "../pages/CreateTripPage";

function AppRoutes({
    trips,
    searchQuery,
    setSearchQuery,
    onDeleteTrip,
    onAddTrip,
    isLoading,
    error,
}) {
    return (
        <Routes>
            <Route
                path="/"
                element={<LandingPage />}
            />

            <Route
                path="/dashboard"
                element={
                    <DashboardPage
                        trips={trips}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                        onDeleteTrip={onDeleteTrip}
                        isLoading={isLoading}
                        error={error}
                    />
                }
            />

            <Route
                path="/create"
                element={
                    <CreateTripPage
                        onAddTrip={onAddTrip}
                    />
                }
            />

            <Route
                path="*"
                element={<p>Page not found</p>}
            />
        </Routes>
    );
}

export default AppRoutes;
