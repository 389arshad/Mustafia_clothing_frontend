// src/screens/GarmentDetailRoute.jsx
// Router wrapper for route  /garment/:category/:id
import { Link, useLocation, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { CATEGORIES } from "../api/productApi";
import { GarmentDetailScreen } from "./GarmentDetailScreen";

export default function GarmentDetailRoute() {
  const { category, id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { openBookingModal } = useOutletContext(); // provided by App.jsx

  if (!CATEGORIES.includes(category) || !/^\d+$/.test(id ?? "")) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center flex flex-col items-center gap-3">
        <span className="material-symbols-outlined text-[52px] text-[#48624b]">search_off</span>
        <h2 className="font-headline-md text-[#0c200d] font-bold text-[22px]">यह पृष्ठ नहीं मिला</h2>
        <Link
          to="/collection"
          className="mt-3 px-6 py-2.5 rounded-lg bg-[#006c00] text-white font-label-md font-semibold hover:bg-[#008800] transition-colors"
        >
          संग्रह पर लौटें
        </Link>
      </div>
    );
  }

  // product passed from the list (instant render); otherwise the screen fetches it by id
  const seed = state?.product && String(state.product.id) === id ? state.product : null;

  return (
    <GarmentDetailScreen
      key={`${category}-${id}`}
      garment={seed}
      category={category}
      productId={id}
      onNavigateHome={() => navigate("/")}
      onNavigateCollection={() => navigate("/collection")}
      onOpenBookingModal={openBookingModal}
    />
  );
}
