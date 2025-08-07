import LeftSidebar from "../components/LeftSidebar";
import MainContent from "../components/MainContent";
import ReviewBar from "../components/ReviewBar";

function OrderReviewPage() {
  return (
    <div className="flex min-h-screen bg-gray-100 px-4 py-6 gap-4">
      {/* Left Sidebar */}
      <div className="w-[18%]">
        <LeftSidebar />
      </div>

      {/* Main Order Content */}
      <div className="w-[75%]">
        <div className="bg-white p-6 shadow">
          <MainContent />
        </div>
      </div>

      {/* Review Section */}
      <div className="w-[27%]">
        <div className="bg-white p-4 shadow">
          <ReviewBar />
        </div>
      </div>
    </div>
  );
}

export default OrderReviewPage;
