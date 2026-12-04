
import { useEffect, useRef, useState } from "react";

import {
  Brain,
  TrendingUp,
  Database,
  ChartNoAxesCombined,
  Cloud,
  Award,
  Trophy,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import { achievements } from "@/data/achievements";


// ==========================================
// ACHIEVEMENT ICONS
// ==========================================

const iconMap = {
  brain: Brain,
  "trending-up": TrendingUp,
  database: Database,
  chart: ChartNoAxesCombined,
  cloud: Cloud,
  award: Award,
};


// ==========================================
// ACHIEVEMENT COLORS
// ==========================================

const colorMap = {
  teal: {
    text: "text-primary",
    background: "bg-primary/10",
    border: "border-primary/20",
    hover: "hover:border-primary/50",
    glow: "hover:shadow-primary/10",
  },

  blue: {
    text: "text-blue-400",
    background: "bg-blue-400/10",
    border: "border-blue-400/20",
    hover: "hover:border-blue-400/50",
    glow: "hover:shadow-blue-400/10",
  },

  purple: {
    text: "text-purple-400",
    background: "bg-purple-400/10",
    border: "border-purple-400/20",
    hover: "hover:border-purple-400/50",
    glow: "hover:shadow-purple-400/10",
  },

  amber: {
    text: "text-highlight",
    background: "bg-highlight/10",
    border: "border-highlight/20",
    hover: "hover:border-highlight/50",
    glow: "hover:shadow-highlight/10",
  },
};


// ==========================================
// ANIMATED COUNTER
// ==========================================

const AnimatedCounter = ({ value, suffix = "" }) => {

  const [count, setCount] = useState(0);

  const counterRef = useRef(null);

  useEffect(() => {

    const element = counterRef.current;

    if (!element) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      setCount(value);
      return;
    }

    let animationFrame;
    let startTime = null;

    const duration = 1600;

    const animate = (timestamp) => {

      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      // Smooth easing animation
      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      setCount(
        Math.round(easedProgress * value)
      );

      if (progress < 1) {
        animationFrame =
          requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {

        if (entry.isIntersecting) {

          observer.disconnect();

          animationFrame =
            requestAnimationFrame(animate);
        }
      },
      {
        threshold: 0.3,
      }
    );

    observer.observe(element);

    return () => {

      observer.disconnect();

      if (animationFrame !== undefined) {
        cancelAnimationFrame(animationFrame);
      }
    };

  }, [value]);

  return (
    <span
      ref={counterRef}
      aria-label={`${value.toLocaleString("en-US")}${suffix}`}
    >
      <span aria-hidden="true">
        {count.toLocaleString("en-US")}
        {suffix}
      </span>
    </span>
  );
};


// ==========================================
// ACHIEVEMENT CARD
// ==========================================

const AchievementCard = ({ achievement, index }) => {

  const Icon = iconMap[achievement.icon] || Trophy;

  const colors =
    colorMap[achievement.color] || colorMap.teal;

  return (
    <article
      className={`
        group relative
        glass rounded-2xl
        border border-border/50
        p-6 sm:p-7
        flex flex-col h-full
        overflow-hidden
        animate-fade-in
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-xl
        ${colors.hover}
        ${colors.glow}
      `}
      style={{
        animationDelay: `${index * 100}ms`,
      }}
    >

      {/* Decorative Background Icon */}
      <Icon
        aria-hidden="true"
        className={`
          absolute -top-5 -right-5
          w-32 h-32
          opacity-[0.035]
          pointer-events-none
          ${colors.text}
        `}
      />

      {/* Achievement Icon */}
      <div
        className={`
          w-14 h-14
          rounded-2xl
          flex items-center justify-center
          border
          mb-5
          transition-transform duration-300
          group-hover:scale-110
          ${colors.background}
          ${colors.border}
        `}
      >
        <Icon
          aria-hidden="true"
          className={`w-7 h-7 ${colors.text}`}
        />
      </div>

      {/* Achievement Category */}
      <span className="
        text-xs font-medium
        uppercase tracking-wider
        text-muted-foreground
        mb-2
      ">
        {achievement.category}
      </span>

      {/* Animated Achievement Value */}
      <div
        className={`
          text-4xl sm:text-5xl
          font-bold tracking-tight
          tabular-nums
          mb-3
          ${colors.text}
        `}
      >
        <AnimatedCounter
          value={achievement.value}
          suffix={achievement.suffix}
        />
      </div>

      {/* Achievement Title */}
      <h3 className="
        text-lg font-semibold
        text-foreground
        mb-3
      ">
        {achievement.title}
      </h3>

      {/* Achievement Description */}
      <p className="
        text-sm leading-relaxed
        text-muted-foreground
        mb-6
      ">
        {achievement.description}
      </p>

      {/* Supporting Project or Certificate */}
      {achievement.link && (
        <div className="
          mt-auto pt-4
          border-t border-border/50
        ">
          <Link
            to={achievement.link}
            aria-label={`${achievement.linkLabel}: ${achievement.title}`}
            className={`
              inline-flex items-center gap-2
              text-sm font-medium
              hover:underline
              underline-offset-4
              transition-all duration-300
              ${colors.text}
            `}
          >
            {achievement.linkLabel}

            <ArrowUpRight className="
              w-4 h-4
              transition-transform duration-300
              group-hover:translate-x-0.5
              group-hover:-translate-y-0.5
            " />

          </Link>
        </div>
      )}

    </article>
  );
};


// ==========================================
// MAIN ACHIEVEMENTS SECTION
// ==========================================

export const Achievements = () => {

  return (
    <section
      id="achievements"
      className="
        relative py-24
        overflow-hidden
        scroll-mt-24
      "
    >

      {/* Background Glow */}
      <div className="
        absolute top-1/2 left-1/2
        -translate-x-1/2 -translate-y-1/2
        w-[600px] h-[600px]
        rounded-full
        bg-primary/5
        blur-[150px]
        pointer-events-none
      " />

      <div className="
        container mx-auto
        px-6 relative z-10
      ">

        {/* Section Header */}
        <div className="
          text-center max-w-2xl
          mx-auto mb-14
        ">

          <div className="
            inline-flex items-center gap-2
            px-4 py-2 rounded-full
            bg-primary/10
            border border-primary/20
            text-primary
            text-xs font-medium
            tracking-wider uppercase
            mb-5
          ">
            <Trophy className="w-4 h-4" />
            Milestones & Accomplishments
          </div>

          <h2 className="
            text-4xl md:text-5xl
            font-bold mb-5
          ">
            My{" "}
            <span className="text-primary">
              Achievements
            </span>
          </h2>

          <p className="
            text-muted-foreground
            leading-relaxed
          ">
            Turning knowledge into measurable results.
            A collection of technical accomplishments,
            project milestones, and continuous learning
            throughout my journey in technology.
          </p>

        </div>

        {/* Achievement Cards */}
        <div className="
          grid grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
        ">

          {achievements.map((achievement, index) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              index={index}
            />
          ))}

        </div>

        {/* Bottom Message */}
        <div className="
          flex items-center justify-center
          gap-2 mt-10
          text-sm text-muted-foreground
        ">
          <TrendingUp className="w-4 h-4 text-primary" />

          <span>
            Continuously learning, building, and improving.
          </span>
        </div>

      </div>

    </section>
  );
};
