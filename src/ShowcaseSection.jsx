import React from "react";
import {
  Trophy,
  Flame,
  CheckSquare,
  Dumbbell,
  Activity,
  BarChart
} from "lucide-react";

const ShowcaseSection = () => {
  return (
    <section className="bg-[#0B1C2D] text-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold">
            Discipline Meets <span className="text-emerald-400">Fitness</span>
          </h2>
          <p className="mt-4 text-gray-300">
            This is not just a to-do app. It’s a complete system for building
            discipline and physical strength together.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* LEFT: DISCIPLINE SYSTEM */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-8">
            <h3 className="text-2xl font-semibold mb-6">
              Discipline System
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
                  <CheckSquare size={22} />
                </div>
                <div>
                  <h4 className="font-semibold">Task-Based Discipline</h4>
                  <p className="text-sm text-gray-300">
                    Each task must be confirmed on time to earn points.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <Trophy size={22} />
                </div>
                <div>
                  <h4 className="font-semibold">Smart Scoring Logic</h4>
                  <p className="text-sm text-gray-300">
                    On-time completion increases score, missed tasks reduce it.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-orange-500/20 text-orange-400 flex items-center justify-center">
                  <Flame size={22} />
                </div>
                <div>
                  <h4 className="font-semibold">Streak Benefits</h4>
                  <p className="text-sm text-gray-300">
                    Maintain daily and weekly streaks to build consistency.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: FITNESS SYSTEM */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-8">
            <h3 className="text-2xl font-semibold mb-6">
              Fitness System
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center">
                  <Dumbbell size={22} />
                </div>
                <div>
                  <h4 className="font-semibold">Workout Routines</h4>
                  <p className="text-sm text-gray-300">
                    Create and schedule workouts by muscle group.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
                  <Activity size={22} />
                </div>
                <div>
                  <h4 className="font-semibold">Muscle Group Split</h4>
                  <p className="text-sm text-gray-300">
                    Train chest, legs, back, arms, abs, and more.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <BarChart size={22} />
                </div>
                <div>
                  <h4 className="font-semibold">Fitness Tracking Preview</h4>
                  <p className="text-sm text-gray-300">
                    Visualize workouts completed and weekly fitness progress.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ShowcaseSection;
