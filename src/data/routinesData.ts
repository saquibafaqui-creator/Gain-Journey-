import { RoutineTask, TrackName } from '../types';

export const INITIAL_PRESET_GOALS = {
  salary_booster: {
    caloriesGoal: 2200,
    proteinGoal: 120,
    carbsGoal: 250,
    fatGoal: 70,
    waterGoalMl: 2500,
  },
  weight_loss: {
    caloriesGoal: 1800,
    proteinGoal: 140,
    carbsGoal: 160,
    fatGoal: 50,
    waterGoalMl: 3000,
  },
  weight_gain: {
    caloriesGoal: 3000,
    proteinGoal: 180,
    carbsGoal: 380,
    fatGoal: 85,
    waterGoalMl: 3500,
  },
};

// Programmatic generation of 30 structured, high-fidelity days for each track (Free & Premium tracks)
export function getRoutineForTrack(track: TrackName, isPremiumUnlocked: boolean): RoutineTask[] {
  const days: RoutineTask[] = [];

  for (let i = 1; i <= 30; i++) {
    const isDayPremium = i > 15; // First 15 days can be free, or we can make a dedicated premium visual flag
    // Let's mark days 1-30 as either "free" or "premium". The prompt asks:
    // "and after that 9.99 sends for a month and then there should be a free routine for the 30 days and there should be a premium routine"
    // Let's make a complete 30 days free routine AND a separate pro tier layout options. Or let's make days 1-30 Free,
    // and days 1-30 Premium tier with advanced premium features! This is amazing. Let's make a flag `type: 'free' | 'premium'`.
    
    if (track === 'salary_booster') {
      // SALARY BOOSTER TRACK
      if (!isPremiumUnlocked && isDayPremium) {
        // Locked premium days (16-30 require subscription)
        days.push({
          dayNumber: i,
          title: `💼 [PREMIUM] High-Tier Strategy Day ${i}`,
          taskDescription: `Unlock the $9.99 Premium Gold subscription to access advanced negotiation, resume templates, specific portfolio assets, mock interview transcripts, and professional salary booster checks.`,
          tips: [`Advanced salary benchmarks`, `Email template download`, `Mock negotiation script`],
          type: 'premium',
          category: 'career',
          durationMin: 45,
        });
      } else {
        // Free routine days (e.g. 1-15 free, or we do full 30 days of distinct helpful checklists)
        const freeTasks = [
          {
            title: "Market Value Baseline Research",
            desc: "Perform benchmark salary surveys using Payscale, Glassdoor, and LinkedIn Salaries. Document high, low, and average pay scales for your local market and dynamic remote positions.",
            tips: ["Save 3 market estimates", "Look up total comps including bonuses", "Take notes on key high-paying skills"],
            cat: "career" as const,
          },
          {
            title: "Skills Gap Analysis & Plan",
            desc: "Identify top skills demanded in positions that offer 20-40% higher salaries. Write down specific goals to acquire or showcase these skills this month.",
            tips: ["Review 5 current job postings", "Find 1 online training course", "Schedule skill-building time"],
            cat: "career" as const,
          },
          {
            title: "LinkedIn Brand Refresh",
            desc: "Update your target headline beyond just your job title. Use key performance metrics and action verbs. Write a high-impact intro summary.",
            tips: ["Upload a professional headshot", "Use industry keywords", "Enable 'Open to Work' (privately if employed)"],
            cat: "career" as const,
          },
          {
            title: "Quantifying Career Achievements",
            desc: "Audit your past and present roles. Convert responsibilities into high-impact numeric outcomes (e.g., 'saved 15 hours per week', 'increased conversion rates by 8%').",
            tips: ["Draft 5 bullet points with metrics", "Focus on scale/impact", "Save results in a secure career log"],
            cat: "career" as const,
          },
          {
            title: "Build the Ideal Resume Shell",
            desc: "Reformat your career history into a high-impact single-page resume block. Highlight achievements and clean tracking keywords.",
            tips: ["Drop old irrelevant columns", "Use standard crisp margins", "Export to a clean searchable PDF"],
            cat: "career" as const,
          },
          {
            title: "Create a Direct Value Proposal",
            desc: "Write down the top 3 ways you directly save money, accelerate timelines, or increase revenue for your current or future organization.",
            tips: ["Align with executive objectives", "Formulate short business pitches", "Keep it simple and visual"],
            cat: "career" as const,
          },
          {
            title: "Draft a Professional Recruiter Intro",
            desc: "Write an elegant, brief introduction message to send to executive recruiters or hiring managers in your space.",
            tips: ["Keep it under 150 words", "Focus on what value you deliver", "Ask for a brief introductory callback"],
            cat: "career" as const,
          },
          {
            title: "Build an Online Portfolio Page",
            desc: "Set up a clean modern page (GitHub, Notion portfolio, or simple landing page) presenting 2-3 of your absolute best career projects.",
            tips: ["Use crisp screenshots", "Summarize challenge -> action -> outcome", "Link directly in your resume files"],
            cat: "career" as const,
          },
          {
            title: "The Art of Networking Outreach",
            desc: "Reach out to 3 industry peers or senior leaders at companies you admire. Request a brief 10-minute virtual informational chat.",
            tips: ["Do not pitch or sell", "Ask open-ended career questions", "Express genuine interest in their journey"],
            cat: "career" as const,
          },
          {
            title: "Soft Skills & Communication Check",
            desc: "Practice delivery, active listening, and clear conciseness. Record a 2-minute video pitch of your background to critique yourself.",
            tips: ["Avoid vocal fillers (like 'um', 'ah')", "Practice comfortable eye contact", "Focus on a confident speaking voice"],
            cat: "career" as const,
          },
          {
            title: "Internal Negotiation Document",
            desc: "Prepare a bulleted tracking sheet of your stellar contributions over the last 6-12 months. Save this to present when requesting promotions.",
            tips: ["Highlight extra projects taken", "Show customer/stakeholder praise", "Quantify all efficiency changes"],
            cat: "career" as const,
          },
          {
            title: "Research Advanced AI Tools",
            desc: "Learn to utilize advanced tools (like Gemini, GitHub Copilot, spreadsheet modeling APIs) to save yourself 5-10 hours every single week.",
            tips: ["Identify manual repetitive workflows", "Draft automation prompts", "Boost daily workflow volume"],
            cat: "career" as const,
          },
          {
            title: "Target Company Shortlist",
            desc: "Identify 10 high-growth companies that are actively hiring or expanding. Follow their executives and news feeds on professional media.",
            tips: ["Look for corporate press releases", "Identify pain points they face", "Keep a running list of openings"],
            cat: "career" as const,
          },
          {
            title: "Elevator Pitch Polish",
            desc: "Define exactly who you are, what problems you solve, and what level of salary compensation you target in response to recruiter outreach.",
            tips: ["Keep it extremely polite but firm", "Specify ranges aligned with benchmarks", "Avoid selling yourself short"],
            cat: "career" as const,
          },
          {
            title: "Mock Interview Challenge",
            desc: "Solve 5 behavioral interview queries using the STAR method (Situation, Task, Action, Result). State results clearly.",
            tips: ["Highlight cross-functional work", "Clearly explain your specific actions", "Wrap up and emphasize the metric score"],
            cat: "career" as const,
          },
        ];

        // Fill remaining days with customized items for salary boosters
        const taskIdx = (i - 1) % freeTasks.length;
        const baseTask = freeTasks[taskIdx];
        days.push({
          dayNumber: i,
          title: `💼 Day ${i}: ${baseTask.title}`,
          taskDescription: `Today's objective: ${baseTask.desc} Set clear checkpoints and execute details with persistent discipline.`,
          tips: baseTask.tips,
          type: 'free',
          category: 'career',
          durationMin: 30,
        });
      }
    } else if (track === 'weight_loss') {
      // WEIGHT LOSS TRACK
      if (!isPremiumUnlocked && isDayPremium) {
        days.push({
          dayNumber: i,
          title: `🏃‍♂️ [PREMIUM] Calorie Shred Day ${i}`,
          taskDescription: `Unlock the $9.99 Premium Gold subscription to access professional high-intensity workouts, customized macros calculating logs, weight loss charts, expert coaching audio and step-by-step videos.`,
          tips: [`Advanced HIIT workout planner`, `Custom low-carb shopping list`, `Dietician weekly tips`],
          type: 'premium',
          category: 'workout',
          durationMin: 45,
        });
      } else {
        const lossTasks = [
          {
            title: "Metabolic Deficit Calculator",
            desc: "Calculate your exact TDEE (Total Daily Energy Expenditure). Deduct 300 to 500 calories to safely state your daily fat loss budget.",
            tips: ["Track starting weight", "Aim for moderate progress", "Set hydration target to 3 liters"],
            cat: "nutrition" as const,
          },
          {
            title: "NEAT Step Focus (8K Steps)",
            desc: "Increase non-exercise thermogenesis by walking more. Take 15-minute walks after each main meal of the day.",
            tips: ["Take stairs instead of elevators", "Track with steps app", "Park further away to move more"],
            cat: "workout" as const,
          },
          {
            title: "Protein Slicing & Meal Prep",
            desc: "Ensure every meal you consume today has at least 30g of absolute lean protein. It keeps you satiated and protects hard-earned muscle mass.",
            tips: ["Eat chicken breasts or tofu", "Avoid high-sugar dressings", "Eat greens before starch"],
            cat: "nutrition" as const,
          },
          {
            title: "Full-Body Strength Conditioning",
            desc: "Perform 3 robust sets of squats, pushes, and pulls. Bodyweight exercises work great (30 mins of compound circuits).",
            tips: ["Take 60s rest between sets", "Focus on perfect form", "Keep core engaged"],
            cat: "workout" as const,
          },
          {
            title: "Zero-Liquid Calories Habit",
            desc: "Replace all juices, sweet sodas, sugar-heavy teas, or energy drinks with pure ice-cold water, sparkling mineral waters, or plain black coffee.",
            tips: ["Saves up to 400 calories/day", "Reduces blood sugar spikes", "Improves overall energy"],
            cat: "nutrition" as const,
          },
          {
            title: "Dynamic Core & HIIT Interval",
            desc: "Complete 15 minutes of dynamic alternating intervals: Jumping Jacks, Planks, and Mountain Climbers. 40s active, 20s recovery.",
            tips: ["Keep intervals short but intense", "Breathe through the diaphragm", "Modify if joints feel sore"],
            cat: "workout" as const,
          },
          {
            title: "Mindful Eating Scan",
            desc: "Eat slowly without looking at digital screens, phones, or television today. Check your hunger cues at 50% through the plate.",
            tips: ["Chew each bite 15 times", "Put utensils down between bites", "Stop when 80% full"],
            cat: "mindset" as const,
          },
          {
            title: "Outdoor Cardio Walk & Jog",
            desc: "Enjoy 40 minutes of steady-state low-intensity aerobic cardio. Keep your heart rate at roughly 120-130 BPM where breathing is conversational.",
            tips: ["Listen to local fitness tips", "Keep a steady active pace", "Stretch calves post-cardio"],
            cat: "workout" as const,
          },
          {
            title: "Fibre & Hydration Uplift",
            desc: "Add 2 full cups of green vegetables (spinach, broccoli, cucumbers) and consume extra water to improve digestion and metabolism.",
            tips: ["Aim for 30g fibre daily", "Reduces visceral bloating", "Improves workout endurance"],
            cat: "nutrition" as const,
          },
          {
            title: "Resistance Progression Workout",
            desc: "Complete 4 sets of lunges, dumbbell rows (or incline pullups), and standard/assisted pushups. Apply overload.",
            tips: ["Increase repetitions or resistance", "Keep a log of performance", "Log post-workout meals"],
            cat: "workout" as const,
          },
          {
            title: "Sugar Detoxing Strategy",
            desc: "Read labels carefully today and avoid snacks with added glucose, syrup or sugar. Trade for organic berries if cravings hit.",
            tips: ["Berries contain valuable antioxidants", "Fibre in fruit slows digestion", "Check nutrition details"],
            cat: "nutrition" as const,
          },
          {
            title: "Active Core Stability Session",
            desc: "Enjoy a dedicated 20-minute flow of Bird-Dogs, Side Planks, and Glute Bridges to secure spinal core stability.",
            tips: ["Rest 45 seconds between exercises", "Squeeze glutes at peak movement", "Keep deep breaths ongoing"],
            cat: "workout" as const,
          },
          {
            title: "Sleep & Recovery Catalyst",
            desc: "Secure 8 full hours of sleep. Settle in a completely dark and cool room, and turn off all digital electronics 45 minutes before bedding.",
            tips: ["Improves leptin & ghrelin cues", "Increases morning metabolism", "Averages lower hunger rates"],
            cat: "mindset" as const,
          },
          {
            title: "Tabata Burner Challenge",
            desc: "Perform 4 minutes of intense Tabata: 20s burpees, 10s absolute rest. Complete 8 rounds back-to-back.",
            tips: ["Push as hard as you can safely", "Take deep recovery deep breaths", "Hydrate immediately after"],
            cat: "workout" as const,
          },
          {
            title: "Progress Review Checklist",
            desc: "Measure waist circumference, perform weighing, and review calorie logs from the past two weeks. Notice trends.",
            tips: ["Weight fluctations are normal", "Observe energy scales", "Celebrate small victories!"],
            cat: "mindset" as const,
          },
        ];

        const taskIdx = (i - 1) % lossTasks.length;
        const baseTask = lossTasks[taskIdx];
        days.push({
          dayNumber: i,
          title: `🏃‍♂️ Day ${i}: ${baseTask.title}`,
          taskDescription: `${baseTask.desc} Follow consistent patterns to stay in healthy caloric deficit.`,
          tips: baseTask.tips,
          type: 'free',
          category: baseTask.cat,
          durationMin: 35,
        });
      }
    } else if (track === 'weight_gain') {
      // WEIGHT GAIN TRACK
      if (!isPremiumUnlocked && isDayPremium) {
        days.push({
          dayNumber: i,
          title: `💪 [PREMIUM] Bulking Overload Day ${i}`,
          taskDescription: `Unlock the $9.99 Premium Gold subscription to access heavy lifting routines, custom hypertrophic templates, mass gainer shakes ingredients, recovery guidelines, and professional mass tracker logs.`,
          tips: [`Max progressive overload log`, `Post-workout calorie dense plans`, `Expert form cues`],
          type: 'premium',
          category: 'workout',
          durationMin: 50,
        });
      } else {
        const gainTasks = [
          {
            title: "Hypertrophic Calorie Surplus",
            desc: "Add 300 to 500 surplus calories above your baseline maintenance. This fuel provides the energy needed to synthesise muscle tissue.",
            tips: ["Log everything eaten", "Aim to gain 0.5kg/week", "Prepare mass gainer shakes"],
            cat: "nutrition" as const,
          },
          {
            title: "Compound Lift Foundations",
            desc: "Perform heavy-weight exercises: Squats and Bench Presses. Complete 4 sets of 6-8 repetitions with moderate rest (90s).",
            tips: ["Squeeze shoulder blades", "Engage core and drop deep", "Prioritize safety and form"],
            cat: "workout" as const,
          },
          {
            title: "Massive Protein Allocation",
            desc: "Target 2.0g protein per kg of bodyweight. Add scrambled eggs with toast, milk, chicken breast, or protein whey isolate to fuel muscle restoration.",
            tips: ["Include healthy dense snacks", "Drink milk or plant soy base", "Eat every 3-4 hours"],
            cat: "nutrition" as const,
          },
          {
            title: "Hypertrophic Upper Pulls",
            desc: "Focus on pullups, barbell bent-over rows, and biceps curls to target upper posterior muscle fibers. 4 sets, 8-12 reps.",
            tips: ["Maintain neutral flat spine", "Pull from the elbows", "Maximize mind-muscle cue"],
            cat: "workout" as const,
          },
          {
            title: "Dense Carbohydrate Loading",
            desc: "Utilize carbohydrates (sweet potatoes, jasmine rice, clean oatmeal) to restore glycogen reserves in your muscle fibres.",
            tips: ["Carbs protect protein breakdown", "Eat rice within 2 hrs postlift", "Keeps muscles looking full"],
            cat: "nutrition" as const,
          },
          {
            title: "Leg Hypertrophy Overload",
            desc: "Focus on lower limbs: Deadlifts, Lunges, and Standing Calf Raises. Muscle building in leg exercises releases natural growth factors.",
            tips: ["Keep a solid braced chest", "Squeeze hamstrings and glutes", "Rest 2 full minutes between legs sets"],
            cat: "workout" as const,
          },
          {
            title: "Intra-Workout Hydration Check",
            desc: "Ensure you consume plenty of electrolytes and water during heavy workouts. Dehydrated muscle tissue is highly prone to injuries.",
            tips: ["Drink 1L water during lifting", "Add a pinch of sea salt", "Improves overall lifting volume"],
            cat: "nutrition" as const,
          },
          {
            title: "Upper Body Push Amplification",
            desc: "Perform Overhead Shoulder Presses, Incline Dumbbell Bench Presses, and Triceps Dips. Build powerful structural shoulders.",
            tips: ["Stop shoulders from flaring out", "Keep chest tall and wide", "Push to near failure on final sets"],
            cat: "workout" as const,
          },
          {
            title: "Healthy Fats Density Boosting",
            desc: "Add calorie-dense healthy fats (Avocados, almonds, olive oil, organic peanut butter) to boost calorie count without extreme bloat.",
            tips: ["1 tablespoon peanut butter is 100 kcal", "Extremely easy to snack on", "Excellent heart health boost"],
            cat: "nutrition" as const,
          },
          {
            title: "Active Functional Restoration",
            desc: "Take an easy active recovery walking day. Perform structural stretching of quadriceps, chest, lower back, and hamstrings.",
            tips: ["Lower stress levels", "Increases general blood flow", "Prepares body for heavy lifts"],
            cat: "workout" as const,
          },
          {
            title: "Clean High-Comp Meal Sourcing",
            desc: "Build a high-calorie lean meal. Combine grass-fed beef or salmon with sliced avocado, organic quinoa, and steam broccoli.",
            tips: ["Extremely rich in minerals", "Excellent anti-bloating choice", "Provides massive raw energy"],
            cat: "nutrition" as const,
          },
          {
            title: "Posterior Chain Strengthening",
            desc: "Perform Romanian Deadlifts (RDLs) and Glute Ham Raises. Safeguards lower back health for larger squats.",
            tips: ["Hinge straight from the hips", "Keep barbell very close to body", "Complete 4 sets of 8-10 reps"],
            cat: "workout" as const,
          },
          {
            title: "Rest-Day Nutrition Satiety",
            desc: "Do not drop calorie counts on resting days. The body restores and constructs muscle tissue on resting days primary.",
            tips: ["Eat standard high surplus", "Keeps recovery speed elevated", "Stay consistently hydrated"],
            cat: "nutrition" as const,
          },
          {
            title: "Core Squeeze Strength Challenge",
            desc: "Complete 4 sets of Hanging Leg Raises and Ab-Wheel Rollouts to create a stable container box for heavy squats.",
            tips: ["Do not swing legs", "Tighten abs aggressively", "Rest for 60 seconds"],
            cat: "workout" as const,
          },
          {
            title: "Hypertrophic Volume Milestone",
            desc: "Check lifting weights log and ensure you have managed progressive load (higher weight or higher reps) than Week 1.",
            tips: ["Small progress is massive wins", "Re-evaluate form logs", "Prep upcoming training calendar"],
            cat: "mindset" as const,
          },
        ];

        const taskIdx = (i - 1) % gainTasks.length;
        const baseTask = gainTasks[taskIdx];
        days.push({
          dayNumber: i,
          title: `💪 Day ${i}: ${baseTask.title}`,
          taskDescription: `${baseTask.desc} Fuel, lift heavy, sleep deep, repeat!`,
          tips: baseTask.tips,
          type: 'free',
          category: baseTask.cat,
          durationMin: 40,
        });
      }
    }
  }

  return days;
}
