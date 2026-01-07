import React from "react";
import {
  AlarmClock,
  BarChart3,
  CalendarCheck,
  Dumbbell,
  TrendingUp,
  BellRing
} from "lucide-react";

const features = [
  {
    icon: <AlarmClock size={28} />,
    title: "Smart Alarm System",
    description:
      "Set alarms for every task and workout. Get reminders before time so you never miss your routine."
  },
  {
    icon: <TrendingUp size={28} />,
    title: "Discipline Score & Streaks",
    description:
      "Earn points for completing tasks on time. Build daily, weekly, and monthly discipline streaks."
  },
  {
    icon: <CalendarCheck size={28} />,
    title: "Daily Routine Builder",
    description:
      "Create structured daily routines with multiple tasks and alarms to stay organized."
  },
  {
    icon: <Dumbbell size={28} />,
    title: "Workout Scheduling",
    description:
      "Plan workouts by muscle group, set workout time, and stay consistent with fitness goals."
  },
  {
    icon: <BarChart3 size={28} />,
    title: "Progress Analytics",
    description:
      "Track discipline and fitness progress with daily, weekly, and monthly charts."
  },
  {
    icon: <BellRing size={28} />,
    title: "SMS & Push Reminders",
    description:
      "Receive important reminders via SMS and push notifications so nothing slips."
  }
];

const FeaturesSection = () => {
  return (
    <section className="bg-[#0B1C2D] text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold">
            Everything You Need to Stay
            <span className="text-sky-400"> Disciplined</span>
          </h2>
          <p className="mt-4 text-gray-300">
            A powerful system that combines time management, discipline, and fitness
            into one simple platform.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition"
            >
              <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-sky-500/20 text-sky-400 mb-4">
                {feature.icon}
              </div>

              <h3 className="text-xl font-semibold mb-2">
                {feature.title}
              </h3>

              <p className="text-gray-300 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
