import {
  createBrowserRouter,
  Link,
  redirect,
  useNavigate,
  useOutletContext,
} from "react-router-dom";
import App from "./App.jsx";
import { HomeScreen } from "./screens/HomeScreen.jsx";
import { CollectionScreen } from "./screens/CollectionScreen.jsx";
import { AboutScreen } from "./screens/AboutScreen.jsx";
import GarmentDetailRoute from "./screens/GarmentDetailRoute.jsx";

/* ---------- Route wrappers ----------
   Your screens keep their existing props. These wrappers connect those props
   to the router (useNavigate) and to the modal handlers shared by App via
   the Outlet context, so the screen files need no changes. */

function HomeRoute() {
  const navigate = useNavigate();
  const { openBookingModal, openGarmentModal } = useOutletContext();
  return (
    <HomeScreen
      // onSelectGarment={(garment) => navigate(`/garment/${garment.id}`)}
      onNavigateToCollection={() => navigate("/collection")}
      onNavigateToAbout={() => navigate("/about")}
      onOpenBookingModal={() => openBookingModal()}
      onOpenGarmentModal={openGarmentModal}
    />
  );
}

function CollectionRoute() {
  const { openBookingModal, openGarmentModal } = useOutletContext();
  return (
    <CollectionScreen
      onOpenBookingModal={() => openBookingModal()}
      onOpenGarmentModal={openGarmentModal}
    />
  );
}

function AboutRoute() {
  const { openBookingModal } = useOutletContext();
  return <AboutScreen onOpenBookingModal={() => openBookingModal()} />;
}

function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <h1 className="font-headline-xl text-[#0c200d]">404 – पृष्ठ नहीं मिला</h1>
      <p className="font-body-md text-[#3e4a39] mt-3">
        आप जो पृष्ठ खोज रहे हैं वह उपलब्ध नहीं है।
      </p>
      <Link
        to="/"
        className="inline-block mt-6 px-6 py-3 rounded-lg bg-[#006c00] text-white font-label-md font-semibold hover:bg-[#008800] transition-colors"
      >
        होम पर जाएं
      </Link>
    </div>
  );
}

/* ---------- Legacy link ----------
   Old static-garment URLs (/garment/panna-chanderi-anarkali) no longer have a page,
   so send them to the collection instead of a 404. */

const legacyGarmentLoader = () => redirect("/collection");

/* ---------- Router (object-based) ---------- */

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // layout: Header, Outlet, Footer, bottom nav, modals
    children: [
      { index: true, element: <HomeRoute /> },
      { path: "collection", element: <CollectionRoute /> },
      { path: "about", element: <AboutRoute /> },
      // API-driven detail page: /garment/sarees/12, /garment/suits/7 ...
      { path: "garment/:category/:id", element: <GarmentDetailRoute /> },
      { path: "garment/:garmentId", loader: legacyGarmentLoader },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
