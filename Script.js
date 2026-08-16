
const STORAGE_KEY = 'cambofitness_workout_prompts_v1';
const LANG_KEY = 'cambofitness_language';
const QS = (selector) => document.querySelector(selector);

const translations = {
  en: {
    // Navigation
    home: 'Home',
    workoutPlans: 'Workout Plans',
    tracker: 'Tracker',
    progress: 'Progress',
    exerciseLibrary: 'Exercise Library',
    profile: 'Profile',
    streaks: 'Streaks',
    
    // Hero Section
    welcomeJourney: 'Welcome to Your Fitness Journey 💪',
    heroSubtitle: 'A platform created by Kon Khmer 🇰🇭 with the goal of helping everyone become stronger, healthier and more confident.',
    beginnerOrExperienced: 'Whether you are a beginner or an experienced athlete this website provides workout routines for both men and women including muscle building, strength training, cardio, HIIT, full-body workouts and home workouts.',
    missionSimple: 'Our mission is simple: make fitness more accessible and more motivating, for everyone.',
    buildMuscle: 'Build muscle',
    getStronger: 'Get stronger',
    improveCardio: 'Improve your cardio',
    trackProgress: 'Track your progress',
    reachGoals: 'Reach your goals',
    heroCredit: 'This website was proudly created by Kon Khmer 🇰🇭 bringing together fitness resources and workout guides in one place.',
    heroTagline: 'Start your journey today. Stay consistent. Stay strong. 🇰🇭💪',
    
    // Home Section
    welcomeBack: 'Welcome back',
    readyToCrush: 'Ready to crush today\'s session?',
    currentGoal: 'Current goal',
    startToday: 'Start Today\'s Workout',
    quickProgress: 'Quick Progress',
    weight: 'Weight',
    bestLift: 'Best Lift',
    streak: 'Streak',
    workoutTimer: 'Workout Timer',
    workoutTimerLabel: 'Workout timer',
    startWorkout: 'Start Workout',
    startRest: 'Start Rest',
    todaysWorkout: 'Today\'s Workout',
    
    // Plans Section
    allPlans: 'Workout Plans',
    all: 'All',
    menWomen: 'Men & Women',
    chest: 'Chest',
    back: 'Back',
    legs: 'Legs',
    cardio: 'Cardio',
    weeklySchedule: 'Weekly Combined Schedule',
    addToProgress: 'Add to progress',
    viewExercise: 'View Exercise',
    recoveryDay: 'Recovery day',
    
    // Tracker Section
    trackerTitle: 'Workout Tracker',
    exercise: 'Exercise',
    weight: 'Weight (kg)',
    sets: 'Sets',
    reps: 'Reps',
    notes: 'Notes (optional)',
    addEntry: 'Add Entry',
    noWorkoutsLogged: 'No workouts logged yet. Complete a workout to build your history.',
    noWorkoutsCurrentFilters: 'No workouts match your current filters.',
    noPlansCurrentFilters: 'No plans match the selected filters.',
    noWorkoutHistory: 'No workout history yet. Start tracking to see your progress!',
    delete: 'Delete',
    
    // Progress Section
    progressTitle: 'Your Progress',
    totalWorkouts: 'Total Workouts',
    thisMonth: 'This Month',
    currentStreak: 'Current Streak',
    daysActive: 'days active',
    estCalories: 'Est. Calories',
    burned: 'burned',
    weeklyActivity: 'Weekly Activity',
    workoutByType: 'Workout by Type',
    achievements: 'Achievements',
    workoutHistory: 'Workout History',
    workoutsLabel: 'Workouts',
    firstStep: 'First Step',
    completeFirstWorkout: 'Complete your first workout',
    weekWarrior: 'Week Warrior',
    complete7Workouts: 'Complete 7 workouts',
    monthMaster: 'Month Master',
    complete30Workouts: 'Complete 30 workouts',
    streakBeast: 'Streak Beast',
    maintain7Streak: 'Maintain 7-day streak',
    consistencyKing: 'Consistency King',
    maintain30Streak: 'Maintain 30-day streak',
    fullBodyMaster: 'Full Body Master',
    trainAllMuscles: 'Train all muscle groups',
    
    // Library Section
    libraryTitle: 'Exercise Library',
    searchExercises: 'Search exercises',
    noWorkoutsFit: 'No workout fits these filters right now.',
    logWorkout: 'Log Workout',
    
    // Profile Section
    profileTitle: 'Profile',
    name: 'Name',
    fitnessGoal: 'Fitness goal',
    height: 'Height (cm)',
    profileWeight: 'Weight (kg)',
    experience: 'Experience',
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    weeklyTarget: 'Weekly workouts target',
    saveProfile: 'Save Profile',
    
    // Detail Panel
    markDone: 'Mark Done',
    addToProgressBtn: 'Add to Progress',
    close: 'Close',
    watchWorkout: 'Watch workout',
    watchWorkouts: 'Watch workouts',
    workoutVideoSearches: 'Workout video searches',
    markedDone: 'marked as done',
    addedToProgress: 'added to progress',
    
    // Status Messages
    statusDone: '✓ Done',
    statusLogged: '✓ Logged',
    restTimer: 'Rest timer',
    workoutTimerText: 'Workout timer',
    
    // General
    search: 'Search exercises, plans...',
    consistency: 'Consistency builds results.',
  }
};


const workoutCatalog = [
  { id: 1, name: 'Barbell Bench Press', category: 'Men & Women', type: 'muscle', goal: 'Build Muscle', gender: 'all', experience: 'intermediate', muscle: 'Chest', equipment: 'Barbell', sets: 4, reps: 8, rest: 90, difficulty: 'Intermediate', instructions: 'Keep your feet planted, brace your core, and lower the bar with control to your chest before pressing back up.' },
  { id: 2, name: 'Incline Dumbbell Press', category: 'Men & Women', type: 'muscle', goal: 'Build Muscle', gender: 'all', experience: 'beginner', muscle: 'Chest', equipment: 'Dumbbells', sets: 3, reps: 10, rest: 75, difficulty: 'Beginner', instructions: 'Set the bench at an incline and press with a slow lowering phase for strong chest activation.' },
  { id: 3, name: 'Pull-Ups', category: 'Men & Women', type: 'muscle', goal: 'Build Muscle', gender: 'all', experience: 'advanced', muscle: 'Back', equipment: 'Pull-Up Bar', sets: 4, reps: 6, rest: 90, difficulty: 'Advanced', instructions: 'Use a full range of motion and keep your shoulders down as you pull your chest toward the bar.' },
  { id: 4, name: 'Single-Arm Dumbbell Row', category: 'Men & Women', type: 'muscle', goal: 'Build Muscle', gender: 'all', experience: 'beginner', muscle: 'Back', equipment: 'Dumbbell', sets: 3, reps: 12, rest: 60, difficulty: 'Beginner', instructions: 'Brace your chest on the bench and row the weight toward your hip with a controlled squeeze.' },
  { id: 5, name: 'Standing Overhead Press', category: 'Men & Women', type: 'muscle', goal: 'Strength', gender: 'all', experience: 'intermediate', muscle: 'Shoulders', equipment: 'Barbell', sets: 4, reps: 8, rest: 90, difficulty: 'Intermediate', instructions: 'Drive through the floor, keep the bar stacked over your shoulders, and press overhead without arching your lower back.' },
  { id: 6, name: 'Hammer Curl', category: 'Men & Women', type: 'muscle', goal: 'Build Muscle', gender: 'all', experience: 'beginner', muscle: 'Biceps', equipment: 'Dumbbells', sets: 3, reps: 12, rest: 60, difficulty: 'Beginner', instructions: 'Keep your elbows close to your torso and curl with a neutral grip for biceps and forearm strength.' },
  { id: 7, name: 'Skull Crusher', category: 'Men & Women', type: 'muscle', goal: 'Build Muscle', gender: 'all', experience: 'intermediate', muscle: 'Triceps', equipment: 'EZ Bar', sets: 3, reps: 10, rest: 75, difficulty: 'Intermediate', instructions: 'Lower the bar toward the forehead with elbows pointed up and extend fully without locking out too aggressively.' },
  { id: 8, name: 'Back Squat', category: 'Men & Women', type: 'muscle', goal: 'Strength', gender: 'all', experience: 'intermediate', muscle: 'Legs', equipment: 'Barbell', sets: 4, reps: 8, rest: 120, difficulty: 'Intermediate', instructions: 'Brace your core, sit back and down, and drive through your mid-foot to stand tall.' },
  { id: 9, name: 'Romanian Deadlift', category: 'Men & Women', type: 'muscle', goal: 'Build Muscle', gender: 'all', experience: 'intermediate', muscle: 'Glutes', equipment: 'Barbell', sets: 3, reps: 10, rest: 90, difficulty: 'Intermediate', instructions: 'Keep a soft bend in the knees and hinge at the hips until you feel the hamstrings stretch before standing.' },
  { id: 10, name: 'Cable Crunch', category: 'Men & Women', type: 'muscle', goal: 'Core Strength', gender: 'all', experience: 'beginner', muscle: 'Abs/Core', equipment: 'Cable', sets: 3, reps: 12, rest: 45, difficulty: 'Beginner', instructions: 'Curl your ribcage down while keeping the lower back neutral and your pelvis tucked.' },
  { id: 11, name: 'Kettlebell Full Body Circuit', category: 'Men & Women', type: 'muscle', goal: 'Full Body', gender: 'all', experience: 'beginner', muscle: 'Full Body', equipment: 'Kettlebell', sets: 3, reps: 12, rest: 60, difficulty: 'Beginner', instructions: 'Flow between squat, press, row, and carry to train the whole body in one circuit.' },
  { id: 12, name: 'Treadmill Intervals', category: 'Cardio', type: 'cardio', goal: 'Fat Loss', gender: 'all', experience: 'intermediate', muscle: 'Cardio', equipment: 'Treadmill', duration: 20, intensity: 'High', calories: 220, distance: '2.2 km', difficulty: 'Intermediate', instructions: 'Alternate 1 minute fast and 1 minute easy to build conditioning and improve stamina.' },
  { id: 13, name: 'Outdoor Running', category: 'Cardio', type: 'cardio', goal: 'Endurance', gender: 'all', experience: 'beginner', muscle: 'Cardio', equipment: 'None', duration: 25, intensity: 'Moderate', calories: 210, distance: '3 km', difficulty: 'Beginner', instructions: 'Keep a steady pace, breathe through the nose for the first few minutes, and stay relaxed in the shoulders.' },
  { id: 14, name: 'Stationary Bike Ride', category: 'Cardio', type: 'cardio', goal: 'Fat Loss', gender: 'all', experience: 'beginner', muscle: 'Cardio', equipment: 'Stationary Bike', duration: 30, intensity: 'Moderate', calories: 260, distance: '8 km', difficulty: 'Beginner', instructions: 'Stay in a smooth cadence and focus on steady power throughout the ride.' },
  { id: 15, name: 'Elliptical Blast', category: 'Cardio', type: 'cardio', goal: 'Conditioning', gender: 'all', experience: 'intermediate', muscle: 'Cardio', equipment: 'Elliptical', duration: 18, intensity: 'Moderate', calories: 200, distance: '2 km', difficulty: 'Intermediate', instructions: 'Maintain a strong posture and lean slightly into the motion for a low-impact challenge.' },
  { id: 16, name: 'Rowing Sprint', category: 'Cardio', type: 'cardio', goal: 'Conditioning', gender: 'all', experience: 'advanced', muscle: 'Cardio', equipment: 'Rowing Machine', duration: 15, intensity: 'High', calories: 240, distance: '2.5 km', difficulty: 'Advanced', instructions: 'Drive with your legs, then lean back and pull hard through the handle to keep momentum strong.' },
  { id: 17, name: 'Stair Climber', category: 'Cardio', type: 'cardio', goal: 'Fat Loss', gender: 'all', experience: 'intermediate', muscle: 'Cardio', equipment: 'Stair Climber', duration: 20, intensity: 'Moderate', calories: 200, distance: '1.5 km', difficulty: 'Intermediate', instructions: 'Keep your chest tall and a steady rhythm so the glutes and quads work through each step.' },
  { id: 18, name: 'Jump Rope Intervals', category: 'Cardio', type: 'cardio', goal: 'Conditioning', gender: 'all', experience: 'advanced', muscle: 'Cardio', equipment: 'Jump Rope', duration: 12, intensity: 'High', calories: 180, distance: '1.4 km', difficulty: 'Advanced', instructions: 'Alternate 30 seconds jumping with 30 seconds rest to build coordination and heart-rate control.' },
  { id: 19, name: 'Power Walk', category: 'Cardio', type: 'cardio', goal: 'Recovery', gender: 'all', experience: 'beginner', muscle: 'Cardio', equipment: 'None', duration: 35, intensity: 'Low', calories: 180, distance: '4 km', difficulty: 'Beginner', instructions: 'Walk briskly with tall posture and controlled arm swing to improve daily movement and recovery.' },
  { id: 20, name: 'HIIT Burn Circuit', category: 'Cardio', type: 'cardio', goal: 'Fat Loss', gender: 'all', experience: 'advanced', muscle: 'Cardio', equipment: 'Bodyweight', duration: 15, intensity: 'High', calories: 220, distance: 'N/A', difficulty: 'Advanced', instructions: 'Alternate 20-second bursts and 10-second rests between squat jumps, burpees, mountain climbers, and fast feet.' }
];

const weeklyProgram = [
  { day: 'Day 1', focus: 'Chest + Triceps + Cardio', muscles: ['Chest', 'Triceps'], cardio: 'Treadmill Intervals', level: 'Beginner' },
  { day: 'Day 2', focus: 'Back + Biceps + Cardio', muscles: ['Back', 'Biceps'], cardio: 'Stationary Bike Ride', level: 'Beginner' },
  { day: 'Day 3', focus: 'Rest / Light Cardio', muscles: [], cardio: 'Power Walk', level: 'Recovery' },
  { day: 'Day 4', focus: 'Legs + Glutes + Cardio', muscles: ['Legs', 'Glutes'], cardio: 'Rowing Sprint', level: 'Intermediate' },
  { day: 'Day 5', focus: 'Shoulders + Abs + Cardio', muscles: ['Shoulders', 'Abs/Core'], cardio: 'Elliptical Blast', level: 'Intermediate' },
  { day: 'Day 6', focus: 'Full Body + Cardio', muscles: ['Full Body'], cardio: 'HIIT Burn Circuit', level: 'Advanced' },
  { day: 'Day 7', focus: 'Rest / Recovery', muscles: [], cardio: null, level: 'Recovery' }
];

const youtubeLinks = {
  Chest: 'https://www.youtube.com/results?search_query=chest+workout+muscle+building',
  Back: 'https://www.youtube.com/results?search_query=back+workout+muscle+building',
  Shoulders: 'https://www.youtube.com/results?search_query=shoulder+workout+muscle+building',
  Biceps: 'https://www.youtube.com/results?search_query=biceps+workout+muscle+building',
  Triceps: 'https://www.youtube.com/results?search_query=triceps+workout+muscle+building',
  Legs: 'https://www.youtube.com/results?search_query=leg+workout+muscle+building',
  Glutes: 'https://www.youtube.com/results?search_query=glute+workout+muscle+building',
  'Abs/Core': 'https://www.youtube.com/results?search_query=abs+core+workout',
  'Full Body': 'https://www.youtube.com/results?search_query=full+body+workout+muscle+building',
  Running: 'https://www.youtube.com/results?search_query=running+cardio+workout',
  HIIT: 'https://www.youtube.com/results?search_query=HIIT+cardio+workout',
  Cycling: 'https://www.youtube.com/results?search_query=cycling+cardio+workout',
  'Jump Rope': 'https://www.youtube.com/results?search_query=jump+rope+cardio+workout',
  Treadmill: 'https://www.youtube.com/results?search_query=treadmill+cardio+workout',
  'Men & Women': 'https://www.youtube.com/results?search_query=men+gym+workout+muscle+building',
  Men: 'https://www.youtube.com/results?search_query=men+gym+workout+muscle+building',
  Women: 'https://www.youtube.com/results?search_query=women+gym+workout+muscle+building',
  'Home Workout': 'https://www.youtube.com/results?search_query=home+workout+no+equipment',
  'Beginner Workout': 'https://www.youtube.com/results?search_query=beginner+gym+workout'
};

const defaultState = {
  profile: { name: '', goal: 'Build Muscle', height: '', weight: '', experience: 'beginner', target: 4 },
  activeView: 'home',
  filters: {
    category: 'All',
    type: 'all',
    experience: 'all',
    goal: 'all',
    gender: 'all',
    search: ''
  },
  timer: {
    active: false,
    mode: 'workout',
    secondsLeft: 0,
    intervalId: null
  },
  history: [],
  streak: 0,
  theme: 'dark',
  language: 'en'
};

const state = loadState();

function loadState() {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');

  if (!saved) {
    return structuredClone(defaultState);
  }

  return {
    ...structuredClone(defaultState),
    ...saved,
    profile: { ...defaultState.profile, ...(saved.profile || {}) },
    filters: { ...defaultState.filters, ...(saved.filters || {}) },
    timer: { ...defaultState.timer, ...(saved.timer || {}) }
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getDateKey(date = new Date()) {
  const value = new Date(date);
  return Number.isNaN(value.getTime()) ? '' : `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2, '0')}-${String(value.getDate()).padStart(2, '0')}`;
}

function getStreakStats() {
  const activeDays = new Set(state.history.map((item) => getDateKey(item.date)).filter(Boolean));
  const today = new Date();
  let current = 0;
  for (let offset = 0; ; offset += 1) {
    const day = new Date(today);
    day.setDate(today.getDate() - offset);
    if (!activeDays.has(getDateKey(day))) break;
    current += 1;
  }
  const sortedDays = [...activeDays].sort();
  let longest = 0;
  let run = 0;
  let previous = null;
  sortedDays.forEach((key) => {
    const day = new Date(`${key}T00:00:00`);
    run = previous && (day - previous) === 86400000 ? run + 1 : 1;
    longest = Math.max(longest, run);
    previous = day;
  });
  return { activeDays, current, longest };
}

function refreshStreak() {
  state.streak = getStreakStats().current;
}

function renderStreaks() {
  const { activeDays, current, longest } = getStreakStats();
  QS('#streak-current').textContent = current;
  QS('#streak-longest').textContent = longest;
  const milestone = current < 7 ? 7 : current < 30 ? 30 : 100;
  QS('#streak-goal-title').textContent = `${milestone - current} day${milestone - current === 1 ? '' : 's'} to your ${milestone}-day goal`;
  QS('#streak-goal-copy').textContent = current ? 'Complete a workout each day to keep the momentum going.' : 'Log a workout today to begin.';
  QS('#streak-progress-bar').style.width = `${Math.min(100, (current / milestone) * 100)}%`;
  const calendar = QS('#streak-week');
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  QS('#streak-calendar-title').textContent = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  calendar.innerHTML = '';
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let blank = 0; blank < firstDay; blank += 1) {
    calendar.insertAdjacentHTML('beforeend', '<div class="streak-day empty"></div>');
  }
  for (let dayNumber = 1; dayNumber <= daysInMonth; dayNumber += 1) {
    const day = new Date(year, month, dayNumber);
    const active = activeDays.has(getDateKey(day));
    const isToday = getDateKey(day) === getDateKey(today);
    calendar.insertAdjacentHTML('beforeend', `<div class="streak-day ${active ? 'active' : ''} ${isToday ? 'today' : ''}"><strong>${dayNumber}</strong>${active ? '<span class="streak-day-mark">✓ Workout</span>' : ''}</div>`);
  }
}

function applyTheme() {
  const isLight = state.theme === 'light';
  document.body.classList.toggle('light-mode', isLight);
  const button = QS('#theme-toggle');
  if (button) {
    button.textContent = isLight ? '🌙' : '☀️';
    button.setAttribute('aria-pressed', String(isLight));
    button.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    button.title = button.getAttribute('aria-label');
  }
}

function toggleTheme() {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  applyTheme();
  saveState();
  renderProgress();
}

function getFilteredWorkouts() {
  const searchTerm = state.filters.search.trim().toLowerCase();

  return workoutCatalog.filter((workout) => {
    const matchesCategory = state.filters.category === 'All' || workout.category === state.filters.category || workout.muscle === state.filters.category;
    const matchesType = state.filters.type === 'all' || workout.type === state.filters.type;
    const matchesExperience = state.filters.experience === 'all' || workout.experience === state.filters.experience;
    const matchesGoal = state.filters.goal === 'all' || workout.goal === state.filters.goal || workout.goal.toLowerCase() === state.filters.goal.toLowerCase();
    const matchesGender = state.filters.gender === 'all' || workout.gender === 'all' || workout.gender === state.filters.gender;
    const matchesSearch = !searchTerm || [workout.name, workout.category, workout.muscle, workout.goal, workout.type].join(' ').toLowerCase().includes(searchTerm);

    return matchesCategory && matchesType && matchesExperience && matchesGoal && matchesGender && matchesSearch;
  });
}

function renderHome() {
  const welcomeName = QS('#welcome-name');
  const currentGoal = QS('#current-goal');
  const statWeight = QS('#stat-weight');
  const statStreak = QS('#stat-streak');
  const todaysWorkoutList = QS('#todays-workout-list');

  welcomeName.textContent = state.profile.name ? `Welcome back, ${state.profile.name}!` : 'Ready to crush today\'s session?';
  currentGoal.textContent = state.profile.goal || 'Build Muscle';
  statWeight.textContent = state.profile.weight ? `${state.profile.weight} kg` : '-- kg';
  statStreak.textContent = getStreakStats().current;

  const focusWorkout = getFilteredWorkouts().slice(0, 3);
  todaysWorkoutList.innerHTML = '';

  if (!focusWorkout.length) {
    todaysWorkoutList.innerHTML = `<div class="empty-state">${t('noWorkoutsCurrentFilters')}</div>`;
    return;
  }

  focusWorkout.forEach((workout) => {
    const item = document.createElement('div');
    item.className = 'exercise';
    item.dataset.workoutId = workout.id;
    item.innerHTML = `
      <div class="summary-row">
        <strong>${workout.name}</strong>
        <span>${workout.difficulty || workout.level || 'Beginner'}</span>
      </div>
      <div class="muted">${workout.muscle} • ${workout.sets ? `${workout.sets} sets x ${workout.reps} reps` : `${workout.duration} min`} • ${workout.equipment}</div>
      <div class="muted">${workout.instructions}</div>
      <div class="detail-actions">
        <button class="small primary" data-action="mark-done" data-workout-id="${workout.id}">${t('markDone')}</button>
        <button class="small" data-action="show-workout-detail" data-workout-id="${workout.id}">${t('viewExercise')}</button>
      </div>
    `;
    todaysWorkoutList.appendChild(item);
  });
}

function renderPlans() {
  const container = QS('#plans-list');
  const filterBar = QS('#plans-filter-bar');
  const schedule = QS('#weekly-schedule');

  if (container) {
    container.innerHTML = '';
    const workoutMatches = getFilteredWorkouts();

    if (!workoutMatches.length) {
      container.innerHTML = `<div class="empty-state">${t('noPlansCurrentFilters')}</div>`;
    } else {
      workoutMatches.forEach((workout) => {
        const card = document.createElement('div');
        card.className = 'plan-card card';
        card.dataset.workoutId = workout.id;
        card.innerHTML = `
          <div class="summary-row">
            <h4>${workout.name}</h4>
            <span>${workout.category}</span>
          </div>
          <div class="muted">${workout.muscle} • ${workout.type.toUpperCase()} • ${workout.goal}</div>
          ${workout.type === 'cardio' ? `<div class="muted">${workout.duration} min • ${workout.intensity} • ${workout.calories} kcal</div>` : `<div class="muted">${workout.sets} sets x ${workout.reps} reps • ${workout.rest}s rest</div>`}
          <div class="muted">${workout.instructions}</div>
          <div class="detail-actions">
            <button class="small primary" data-action="add-to-progress" data-workout-id="${workout.id}">${t('addToProgress')}</button>
            <button class="small" data-action="show-workout-detail" data-workout-id="${workout.id}">${t('viewExercise')}</button>
          </div>
        `;
        container.appendChild(card);
      });
    }
  }

  if (filterBar) {
    filterBar.innerHTML = `
      <button class="chip ${state.filters.category === 'All' ? 'active' : ''}" data-action="set-filter" data-filter="category" data-value="All">All</button>
      <button class="chip ${state.filters.category === 'Men & Women' ? 'active' : ''}" data-action="set-filter" data-filter="category" data-value="Men & Women">Men & Women</button>
      <button class="chip ${state.filters.category === 'Chest' ? 'active' : ''}" data-action="set-filter" data-filter="category" data-value="Chest">Chest</button>
      <button class="chip ${state.filters.category === 'Back' ? 'active' : ''}" data-action="set-filter" data-filter="category" data-value="Back">Back</button>
      <button class="chip ${state.filters.category === 'Legs' ? 'active' : ''}" data-action="set-filter" data-filter="category" data-value="Legs">Legs</button>
      <button class="chip ${state.filters.category === 'Cardio' ? 'active' : ''}" data-action="set-filter" data-filter="category" data-value="Cardio">Cardio</button>
    `;
  }

  if (schedule) {
    schedule.innerHTML = '';
    weeklyProgram.forEach((plan) => {
      const block = document.createElement('div');
      block.className = 'plan-card card';
      block.innerHTML = `
        <h4>${plan.day}</h4>
        <div class="muted">${plan.focus}</div>
        ${plan.muscles.length ? `<div class="muted">Focus: ${plan.muscles.join(', ')}</div>` : `<div class="muted">${t('recoveryDay')}</div>`}
        ${plan.cardio ? `<div class="muted">Cardio: ${plan.cardio}</div>` : ''}
      `;
      schedule.appendChild(block);
    });
  }
}

function renderTracker() {
  const list = QS('#tracker-list');
  if (!list) return;

  list.innerHTML = '';
  if (!state.history.length) {
    list.innerHTML = `<div class="empty-state">${t('noWorkoutsLogged')}</div>`;
    return;
  }

  state.history.forEach((session, index) => {
    const item = document.createElement('div');
    item.className = 'entry';
    item.innerHTML = `
      <div>
        <strong>${session.name}</strong>
        <div class="muted">${session.type} • ${session.date}</div>
      </div>
      <button class="small" data-action="delete-history" data-index="${index}">${t('delete')}</button>
    `;
    list.appendChild(item);
  });
}

function renderLibrary() {
  const list = QS('#library-list');
  const search = QS('#lib-search');
  if (!list) return;

  if (search) {
    search.value = state.filters.search;
  }

  const workouts = getFilteredWorkouts();
  list.innerHTML = '';

  if (!workouts.length) {
    list.innerHTML = `<div class="empty-state">${t('noWorkoutsFit')}</div>`;
    return;
  }

  workouts.forEach((workout) => {
    const item = document.createElement('div');
    item.className = 'exercise card';
    item.dataset.workoutId = workout.id;
    item.innerHTML = `
      <div class="summary-row">
        <strong>${workout.name}</strong>
        <span>${workout.experience}</span>
      </div>
      <div class="muted">${workout.category} • ${workout.muscle} • ${workout.equipment}</div>
      ${workout.type === 'cardio' ? `<div class="muted">${workout.duration} min • ${workout.intensity} • ${workout.calories} kcal</div>` : `<div class="muted">${workout.sets}x${workout.reps} • ${workout.rest}s rest</div>`}
      <div class="muted">${workout.instructions}</div>
      <div class="detail-actions">
        <button class="small primary" data-action="add-to-progress" data-workout-id="${workout.id}">${t('logWorkout')}</button>
        <button class="small" data-action="show-workout-detail" data-workout-id="${workout.id}">${t('viewExercise')}</button>
      </div>
    `;
    list.appendChild(item);
  });
}

function renderProgress() {
  // Update streak
  if (QS('#progress-streak')) {
    QS('#progress-streak').textContent = getStreakStats().current;
  }

  // Total workouts
  const totalWorkouts = state.history.length;
  if (QS('#stat-total-workouts')) {
    QS('#stat-total-workouts').textContent = totalWorkouts;
  }

  // This month's workouts
  const today = new Date();
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const monthWorkouts = state.history.filter((h) => new Date(h.date) >= monthStart).length;
  if (QS('#stat-month-workouts')) {
    QS('#stat-month-workouts').textContent = monthWorkouts;
  }

  // Estimated calories
  const caloriesPerWorkout = 250;
  const estimatedCalories = totalWorkouts * caloriesPerWorkout;
  if (QS('#stat-calories')) {
    QS('#stat-calories').textContent = estimatedCalories.toLocaleString();
  }

  // Render achievements
  renderAchievements();

  // Render charts
  renderFrequencyChart();
  renderTypeChart();

  // Render history
  renderProgressHistory();
}

function renderAchievements() {
  const container = QS('#achievements-list');
  if (!container) return;

  const achievements = [
    {
      id: 'first-workout',
      name: 'First Step',
      icon: '🏋️',
      desc: 'Complete your first workout',
      unlocked: state.history.length >= 1
    },
    {
      id: 'week-warrior',
      name: 'Week Warrior',
      icon: '⚡',
      desc: 'Complete 7 workouts',
      unlocked: state.history.length >= 7
    },
    {
      id: 'month-master',
      name: 'Month Master',
      icon: '💪',
      desc: 'Complete 30 workouts',
      unlocked: state.history.length >= 30
    },
    {
      id: 'streak-beast',
      name: 'Streak Beast',
      icon: '🔥',
      desc: 'Maintain 7-day streak',
      unlocked: getStreakStats().current >= 7
    },
    {
      id: 'consistency',
      name: 'Consistency King',
      icon: '👑',
      desc: 'Maintain 30-day streak',
      unlocked: getStreakStats().current >= 30
    },
    {
      id: 'full-body',
      name: 'Full Body Master',
      icon: '🌟',
      desc: 'Train all muscle groups',
      unlocked: getFullBodyAchievement()
    }
  ];

  container.innerHTML = '';
  achievements.forEach((badge) => {
    const item = document.createElement('div');
    item.className = `achievement ${badge.unlocked ? '' : 'locked'}`;
    item.innerHTML = `
      <div class="achievement-icon">${badge.icon}</div>
      <div class="achievement-name">${badge.name}</div>
      <div class="achievement-desc">${badge.desc}</div>
    `;
    container.appendChild(item);
  });
}

function getFullBodyAchievement() {
  const muscles = new Set(state.history.map((h) => h.muscle).filter(Boolean));
  return muscles.size >= 6;
}

function renderFrequencyChart() {
  const canvas = QS('#chart-frequency');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const days = 7;
  const labels = [];
  const data = [];

  const today = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    labels.push(date.toLocaleDateString('en-US', { weekday: 'short' }));

    const dayWorkouts = state.history.filter((h) => {
      const hDate = new Date(h.date);
      return hDate.toDateString() === date.toDateString();
    }).length;

    data.push(dayWorkouts);
  }

  // Destroy existing chart if it exists
  if (window.frequencyChart) {
    window.frequencyChart.destroy();
  }

  const chartText = state.theme === 'light' ? 'rgba(63, 75, 95, 0.9)' : 'rgba(139, 147, 167, 0.8)';
  const chartGrid = state.theme === 'light' ? 'rgba(32, 45, 65, 0.10)' : 'rgba(255, 255, 255, 0.05)';
  window.frequencyChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: t('workoutsLabel'),
          data,
          backgroundColor: 'rgba(124, 92, 255, 0.6)',
          borderColor: 'rgba(124, 92, 255, 1)',
          borderRadius: 6,
          borderSkipped: false
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1,
            color: chartText
          },
          grid: {
            color: chartGrid
          }
        },
        x: {
          ticks: {
            color: chartText
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
}

function renderTypeChart() {
  const canvas = QS('#chart-type');
  if (!canvas) return;

  const types = {};
  state.history.forEach((h) => {
    const type = h.type || 'custom';
    types[type] = (types[type] || 0) + 1;
  });

  const labels = Object.keys(types);
  const data = Object.values(types);
  const colors = ['rgba(124, 92, 255, 0.7)', 'rgba(255, 107, 107, 0.7)', 'rgba(52, 211, 153, 0.7)'];

  const ctx = canvas.getContext('2d');

  // Destroy existing chart if it exists
  if (window.typeChart) {
    window.typeChart.destroy();
  }

  const chartText = state.theme === 'light' ? 'rgba(63, 75, 95, 0.9)' : 'rgba(139, 147, 167, 0.8)';
  window.typeChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: colors.slice(0, labels.length),
          borderColor: state.theme === 'light' ? 'rgba(255, 255, 255, 1)' : 'rgba(15, 23, 36, 1)',
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: chartText,
            padding: 15
          }
        }
      }
    }
  });
}

function renderProgressHistory() {
  const container = QS('#progress-history');
  if (!container) return;

  container.innerHTML = '';

  if (!state.history.length) {
    container.innerHTML = `<div class="empty-state">${t('noWorkoutHistory')}</div>`;
    return;
  }

  state.history.slice(0, 15).forEach((item) => {
    const entry = document.createElement('div');
    entry.className = 'history-item';
    entry.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <div class="history-meta">${item.muscle || item.type} • ${item.date}</div>
      </div>
      <div class="history-badge">${item.action === 'progress' ? t('statusLogged') : t('statusDone')}</div>
    `;
    container.appendChild(entry);
  });
}

function renderView(view) {
  document.querySelectorAll('.view').forEach((panel) => panel.classList.toggle('active', panel.id === `view-${view}`));
  document.querySelectorAll('.nav-btn').forEach((button) => button.classList.toggle('active', button.dataset.view === view));

  state.activeView = view;

  if (view === 'plans') {
    renderPlans();
  }

  if (view === 'tracker') {
    renderTracker();
  }

  if (view === 'library') {
    renderLibrary();
  }

  if (view === 'progress') {
    renderProgress();
  }

  if (view === 'streaks') {
    renderStreaks();
  }
}

function navigateTo(view) {
  renderView(view);
}

function applyFilter(filterName, value) {
  state.filters[filterName] = value;
  saveState();
  renderLibrary();
  renderPlans();
  renderHome();
}

function markWorkoutComplete(workoutId, actionType = 'done') {
  const workout = workoutCatalog.find((item) => item.id === Number(workoutId));
  if (!workout) return;

  state.history.unshift({
    name: workout.name,
    type: workout.type,
    date: new Date().toISOString(),
    muscle: workout.muscle,
    goal: workout.goal,
    action: actionType
  });

  refreshStreak();
  saveState();
  renderHome();
  renderTracker();
  renderProgress();

  const status = QS('#exercise-detail-panel');
  if (status && !status.classList.contains('hidden')) {
    const label = document.createElement('div');
    label.className = 'muted';
    label.textContent = actionType === 'progress' ? `${workout.name} ${t('addedToProgress')}.` : `${workout.name} ${t('markedDone')}.`;
    status.appendChild(label);
  }
}

function deleteHistory(index) {
  state.history.splice(index, 1);
  refreshStreak();
  saveState();
  renderTracker();
  renderProgress();
}

function setLanguage() {
  state.language = state.language === 'en' ? 'km' : 'en';
  document.documentElement.lang = state.language;
  localStorage.setItem(LANG_KEY, state.language);
  saveState();
  applyTranslations();
  // Re-render all views to apply translations
  renderHome();
  renderPlans();
  renderTracker();
  renderLibrary();
  renderProgress();
  renderView(state.activeView || 'home');
}

function t(key) {
  return translations[state.language]?.[key] || translations['en'][key] || key;
}

function applyTranslations() {
  // Update navigation buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    const view = btn.dataset.view;
    const texts = { home: 'home', plans: 'workoutPlans', tracker: 'tracker', progress: 'progress', library: 'exerciseLibrary', profile: 'profile', streaks: 'streaks' };
    btn.textContent = t(texts[view]);
  });
  
  // Update placeholders and labels
  const globalSearch = QS('#global-search');
  if (globalSearch) globalSearch.placeholder = t('search');
}

function updateDailyQuote() {
  const lang = state.language;
  const quotes = lang === 'km' ? [
    'ស្ថិរភាពសាងសង់លម្អិត។',
    'បណ្តុះបណ្តាលដោយគោលដៅ ស្តងយ៉ាងប្រុង។',
    'ទម្ងន់ដ៏ខ្លាំងសាងសង់រាងកាយដ៏ខ្លាំង។',
    'លម្អិតត្រូវបានសាងសង់ម្តងមួយកាលក្នុងពេលវេលា។'
  ] : [
    'Consistency builds results.',
    'Train with purpose, recover with intent.',
    'Strong habits create strong bodies.',
    'Progress is built one session at a time.',
    'Small steps every day become the strength you are proud of tomorrow.',
    'Your only competition is who you were yesterday.',
    'Discipline is choosing what you want most over what you want now.',
    'A strong body starts with a stronger mindset.',
    'Show up for yourself, even on the hard days.',
    'One workout can change your day; repeated workouts can change your life.',
    'The effort you give today becomes your confidence tomorrow.',
    'Keep going. Your future self is watching.'
  ];
  const quoteEl = QS('#daily-quote');
  if (quoteEl) quoteEl.textContent = `"${quotes[Math.floor(Math.random() * quotes.length)]}"`;
}

function setTimer(mode = 'workout') {
  const duration = mode === 'rest' ? 60 : 180;
  state.timer.active = true;
  state.timer.mode = mode;
  state.timer.secondsLeft = duration;
  saveState();

  const timerDisplay = QS('#timer-display');
  const timerLabel = QS('#timer-label');
  if (timerDisplay) timerDisplay.textContent = formatTime(duration);
  if (timerLabel) timerLabel.textContent = mode === 'rest' ? t('restTimer') : t('workoutTimerText');

  clearInterval(state.timer.intervalId);
  state.timer.intervalId = setInterval(() => {
    state.timer.secondsLeft -= 1;
    if (state.timer.secondsLeft <= 0) {
      clearInterval(state.timer.intervalId);
      state.timer.active = false;
      state.timer.intervalId = null;
      if (timerDisplay) timerDisplay.textContent = '00:00';
    } else if (timerDisplay) {
      timerDisplay.textContent = formatTime(state.timer.secondsLeft);
    }
    saveState();
  }, 1000);
}

function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${minutes}:${seconds}`;
}

function openWorkoutDetail(workoutId) {
  const workout = workoutCatalog.find((item) => item.id === Number(workoutId));
  const panel = QS('#exercise-detail-panel');
  if (!workout || !panel) return;

  const isCardio = workout.type === 'cardio';
  const relatedLink = youtubeLinks[workout.muscle] || youtubeLinks[workout.category] || youtubeLinks['Home Workout'];
  const categoryLink = youtubeLinks[workout.category] || youtubeLinks['Men & Women'];

  panel.classList.remove('hidden');
  panel.innerHTML = `
    <div class="detail-layout">
      <div class="video-frame">
        <iframe src="https://www.youtube.com/embed/M7lc1UVf-VE?rel=0" title="${workout.name} video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
      </div>
      <div>
        <div class="summary-row">
          <h3>${workout.name}</h3>
          <span>${workout.difficulty || t('beginner')}</span>
        </div>
        <div class="muted">${workout.category} • ${workout.muscle} • ${workout.equipment}</div>
        <p>${workout.instructions}</p>
        <div class="muted">${isCardio ? `${workout.duration} min • ${workout.intensity} • ${workout.calories} kcal` : `${workout.sets} sets x ${workout.reps} reps • ${workout.rest}s rest`}</div>

        <div class="video-links">
          <h4>${t('workoutVideoSearches')}</h4>
          <div class="detail-actions">
            <a class="primary" href="${relatedLink}" target="_blank" rel="noopener noreferrer">${t('watchWorkout')} ${workout.muscle}</a>
            <a class="secondary" href="${categoryLink}" target="_blank" rel="noopener noreferrer">${t('watchWorkouts')} ${workout.category}</a>
          </div>
        </div>

        <div class="detail-actions">
          <button class="primary" data-action="mark-done" data-workout-id="${workout.id}">${t('markDone')}</button>
          <button class="secondary" data-action="add-to-progress" data-workout-id="${workout.id}">${t('addToProgressBtn')}</button>
          <button class="small" data-action="close-detail">${t('close')}</button>
        </div>
      </div>
    </div>
  `;
}

function closeWorkoutDetail() {
  const panel = QS('#exercise-detail-panel');
  if (panel) panel.classList.add('hidden');
}

function bindEvents() {
  document.querySelectorAll('.nav-btn').forEach((button) => {
    button.addEventListener('click', () => navigateTo(button.dataset.view));
  });

  QS('#start-workout')?.addEventListener('click', () => {
    navigateTo('plans');
  });

  QS('#theme-toggle')?.addEventListener('click', toggleTheme);

  QS('#global-search')?.addEventListener('input', (event) => {
    state.filters.search = event.target.value;
    saveState();
    renderLibrary();
    renderPlans();
  });

  QS('#lib-search')?.addEventListener('input', (event) => {
    state.filters.search = event.target.value;
    saveState();
    renderLibrary();
  });

  QS('#profile-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    state.profile.name = QS('#profile-name').value.trim();
    state.profile.goal = QS('#profile-goal').value.trim() || 'Build Muscle';
    state.profile.height = QS('#profile-height').value.trim();
    state.profile.weight = QS('#profile-weight').value.trim();
    state.profile.experience = QS('#profile-experience').value;
    state.profile.target = Number(QS('#profile-target').value) || 4;
    saveState();
    renderHome();
  });

  QS('#entry-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const exercise = QS('#entry-exercise').value.trim();
    const weight = QS('#entry-weight').value.trim();
    const sets = QS('#entry-sets').value.trim();
    const reps = QS('#entry-reps').value.trim();

    if (!exercise) return;

    state.history.unshift({
      name: exercise,
      type: 'custom',
      date: new Date().toISOString(),
      weight,
      sets,
      reps
    });

    refreshStreak();
    saveState();
    renderTracker();
    renderProgress();
    renderHome();
    event.target.reset();
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-action]');
    if (!button) return;

    const action = button.dataset.action;

    if (action === 'set-filter') {
      applyFilter(button.dataset.filter, button.dataset.value);
      return;
    }

    if (action === 'show-workout-detail') {
      openWorkoutDetail(button.dataset.workoutId);
      return;
    }

    if (action === 'close-detail') {
      closeWorkoutDetail();
      return;
    }

    if (action === 'mark-done' || action === 'complete-workout') {
      markWorkoutComplete(button.dataset.workoutId, 'done');
      return;
    }

    if (action === 'add-to-progress') {
      markWorkoutComplete(button.dataset.workoutId, 'progress');
      return;
    }

    if (action === 'delete-history') {
      deleteHistory(Number(button.dataset.index));
      return;
    }

    if (action === 'workout-timer') {
      setTimer('workout');
      return;
    }

    if (action === 'rest-timer') {
      setTimer('rest');
      return;
    }
  });

  const timerButton = QS('#timer-start');
  timerButton?.addEventListener('click', () => setTimer('workout'));

  const restTimerButton = QS('#timer-rest');
  restTimerButton?.addEventListener('click', () => setTimer('rest'));
}

function init() {
  applyTheme();
  refreshStreak();

  // Load language
  state.language = state.language || localStorage.getItem(LANG_KEY) || 'en';
  document.documentElement.lang = state.language;
  
  // Apply translations and render
  applyTranslations();
  updateDailyQuote();
  window.setInterval(updateDailyQuote, 10000);
  renderHome();
  renderPlans();
  renderTracker();
  renderLibrary();
  renderProgress();
  renderView(state.activeView || 'home');
}

bindEvents();
init();

