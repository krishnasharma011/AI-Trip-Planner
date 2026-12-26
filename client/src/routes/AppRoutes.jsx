
import { Routes, Route } from "react-router-dom";

import LandingPage from "../pages/LandingPage";
import DashboardPage from "../pages/DashboardPage";
import CreateTripPage from "../pages/CreateTripPage";
import TripDetailsPage from "../pages/TripDetailsPage";
import EditTripPage from "../pages/EditTripPage";

function AppRoutes({
    trips,
    searchQuery,
    setSearchQuery,
    onDeleteTrip,
    onAddTrip,
    onUpdateTrip,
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
                path="/trips/:id"
                element={
                    <TripDetailsPage
                        trips={trips}
                        onDeleteTrip={onDeleteTrip}
                    />
                }
            />

            <Route
                path="/trips/:id/edit"
                element={
                    <EditTripPage
                        trips={trips}
                        onUpdateTrip={onUpdateTrip}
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
