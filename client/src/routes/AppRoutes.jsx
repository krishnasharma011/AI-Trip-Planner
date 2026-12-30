
import { Link, Routes, Route } from "react-router-dom";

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
    onRegenerateItinerary,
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
                        onRegenerateItinerary={onRegenerateItinerary}
                        isLoading={isLoading}
                        error={error}
                    />
                }
            />

            <Route
                path="/trips/:id/edit"
                element={
                    <EditTripPage
                        trips={trips}
                        onUpdateTrip={onUpdateTrip}
                        isLoading={isLoading}
                        error={error}
                    />
                }
            />

            <Route
                path="*"
                element={
                    <section className="not-found-card">
                        <h2>404 — Page Not Found</h2>
                        <p>The page you are looking for does not exist.</p>
                        <Link to="/" className="btn btn-primary">
                            Return Home
                        </Link>
                    </section>
                }
            />
        </Routes>
    );
}

export default AppRoutes;
