import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  MapPin,
  Monitor,
  Presentation,
  Users,
  Video,
} from "lucide-react";
import "./talks.css";

export default function TalksShowcase({ talks }) {
  const { t } = useTranslation("talks");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2);
      } else {
        setVisibleCards(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, Math.ceil(talks.length / visibleCards) - 1);

  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [currentIndex, maxIndex]);

  const nextSlide = () => {
    setCurrentIndex((index) => (index < maxIndex ? index + 1 : 0));
  };

  const prevSlide = () => {
    setCurrentIndex((index) => (index > 0 ? index - 1 : maxIndex));
  };

  const trackWidthFactor = talks.length / visibleCards;
  const translationPercent =
    trackWidthFactor > 0 ? (currentIndex * 100) / trackWidthFactor : 0;

  return (
    <section id="talks" className="talks-carousel-section">
      <div className="talks-container">
        <div className="talks-header-row">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="talks-title-area"
          >
            <span className="talks-section-label">{t("subtitle")}</span>
            <h2 className="talks-main-title">{t("title")}</h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="talks-nav-controls"
          >
            <span className="talks-counter">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(maxIndex + 1).padStart(2, "0")}
            </span>
            <div className="talks-arrow-buttons">
              <button
                onClick={prevSlide}
                className="talks-nav-btn prev"
                aria-label="Previous Talk"
                id="talks-prev-btn"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="talks-nav-btn next"
                aria-label="Next Talk"
                id="talks-next-btn"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        </div>

        <div className="talks-carousel-viewport">
          <motion.div
            className="talks-carousel-track"
            animate={{ x: `-${translationPercent}%` }}
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            style={{ width: `${trackWidthFactor * 100}%` }}
          >
            {talks.map((talk, index) => (
              <motion.div
                key={talk.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="talks-card-outer"
                style={{ width: `${100 / talks.length}%` }}
              >
                <div className="talks-card">
                  <div className="talks-card-header">
                    <div className="talk-main-icons">
                      <Presentation size={32} className="talk-main-icon" />
                      {talk.isVirtual && (
                        <Monitor
                          size={20}
                          className="talk-virtual-icon"
                          title="Virtual Talk"
                        />
                      )}
                    </div>
                    <div className="talk-date-badge">
                      <Calendar size={14} />
                      <span>{talk.date}</span>
                    </div>
                  </div>

                  <div className="talks-card-body">
                    <h3 className="talk-title">{talk.title}</h3>
                    <div className="talk-meta">
                      <div className="meta-item">
                        <Users size={16} />
                        <span>{talk.audience}</span>
                      </div>
                      <div className="meta-item">
                        {talk.isVirtual && talk.videoLink ? (
                          <a
                            href={talk.videoLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="location-link virtual"
                            title="Watch recording"
                          >
                            <Video size={16} />
                            <span>
                              {talk.location}
                              {t("video_description")}
                            </span>
                          </a>
                        ) : (
                          <>
                            <MapPin size={16} />
                            <span>{talk.location}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <p className="talk-description">{talk.description}</p>
                  </div>

                  <div className="talks-tags-row">
                    {talk.tags.map((tag) => (
                      <span key={tag} className="talk-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="talks-card-footer">
                    <a
                      href={talk.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`talk-button ${talk.type}`}
                    >
                      {talk.type === "drive" ? (
                        <>
                          <ExternalLink size={18} />
                          <span>{t("presentation_button")}</span>
                        </>
                      ) : (
                        <>
                          <Download size={18} />
                          <span>{t("download_button")}</span>
                        </>
                      )}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {maxIndex > 0 && (
          <div className="talks-indicators-row">
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`talks-dot ${currentIndex === index ? "active" : ""}`}
                aria-label={`Go to slide ${index + 1}`}
                id={`talks-dot-${index}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
