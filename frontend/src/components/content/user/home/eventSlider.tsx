import { useEffect, useState } from "react";
import "./eventSlider.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const mockEvents = [
  {
    id: 1,
    title: "Workshop CV & Phỏng vấn cho Fresher",
    desc: "Hướng dẫn tối ưu CV, mock interview và chia sẻ kinh nghiệm thực chiến.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    pageName: "FPT Career Hub",
    avatar:
      "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 2,
    title: "Talkshow AI & Tương lai ngành IT",
    desc: "Khách mời từ doanh nghiệp chia sẻ xu hướng AI trong 5 năm tới.",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    pageName: "Tech Community",
    avatar:
      "https://i.pravatar.cc/150?img=22",
  },
  {
    id: 3,
    title: "Cuộc thi Startup Sinh viên 2026",
    desc: "Cơ hội nhận đầu tư và mentoring từ các founder công nghệ.",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    pageName: "Innovation Club",
    avatar:
      "https://i.pravatar.cc/150?img=32",
  },
];

export default function EventSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % mockEvents.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const event = mockEvents[current];

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % mockEvents.length);
  };

  const prevSlide = () => {
    setCurrent(
      (prev) => (prev - 1 + mockEvents.length) % mockEvents.length
    );
  };

  return (
    <div className="event-slider">
      <img
        src={event.image}
        alt={event.title}
        className="event-image"
      />

      <div className="event-overlay">
        {/* TOP */}
        <div className="event-top">
          <div className="event-page">
            <img
              src={event.avatar}
              alt=""
              className="event-avatar"
            />

            <span className="event-page-name">
              {event.pageName}
            </span>
          </div>
        </div>

        {/* CONTENT */}
        <div className="event-content">
          <p className="event-badge">
            📅 Sự kiện nổi bật
          </p>

          <h2 className="event-title">
            {event.title}
          </h2>

          <p className="event-desc">
            {event.desc}
          </p>
        </div>

        {/* BUTTON */}
        <button
          className="slide-btn left"
          onClick={prevSlide}
        >
          <ChevronLeft size={20} />
        </button>

        <button
          className="slide-btn right"
          onClick={nextSlide}
        >
          <ChevronRight size={20} />
        </button>

        {/* DOTS */}
        <div className="event-dots">
          {mockEvents.map((_, index) => (
            <span
              key={index}
              className={`dot ${
                index === current ? "active" : ""
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}