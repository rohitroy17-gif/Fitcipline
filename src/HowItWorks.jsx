import React from "react";
import {
  ListTodo,
  Clock,
  Bell,
  CheckCircle,
  BarChart2
} from "lucide-react";

const steps = [
  {
    icon: <ListTodo size={28} />,
    title: "Create Your Daily Routine",
    description:
      "Add your daily tasks and workouts in a structured routine."
  },
  {
    icon: <Clock size={28} />,
    title: "Set Alarms & Workout Times",
    description:
      "Schedule alarms and workout times to stay on track."
  },
  {
    icon: <Bell size={28} />,
    title: "Get Reminders Before Tasks",
    description:
      "Receive smart reminders before each task or workout."
  },
  {
    icon: <CheckCircle size={28} />,
    title: "Confirm Completion",
    description:
      "Mark tasks as completed when you finish them on time."
  },
  {
    icon: <BarChart2 size={28} />,
    title: "Earn Points & Track Progress",
    description:
      "Build discipline with points, streaks, and performance analytics."
  }
];

const HowItWorks = () => {
  return (
    <section className="bg-[#0B1C2D] text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold">
            How It <span className="text-sky-400">Works</span>
          </h2>
          <p className="mt-4 text-gray-300">
            A simple five-step process to build discipline and stay fit every day.
          </p>
        </div>

        {/* Steps */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">

          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center max-w-xs relative"
            >
              {/* Connector Line (Desktop Only) */}
              {index !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 right-[-80px] w-40 h-[2px] bg-white/10"></div>
              )}

              {/* Step Icon */}
              <div className="w-14 h-14 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center mb-4">
                {step.icon}
              </div>

              {/* Step Number */}
              <span className="text-xs text-gray-400 mb-2">
                STEP {index + 1}
              </span>

              {/* Title */}
              <h3 className="text-lg font-semibold mb-2">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-300 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
