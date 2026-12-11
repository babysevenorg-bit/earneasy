export interface SurveyOption {
  id: string;
  text: string;
}

export interface SurveyQuestion {
  id: string;
  text: string;
  type: "single" | "multiple" | "text";
  required: boolean;
  options?: SurveyOption[];
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  reward: number;
  category: string;
  estimatedTime: string;
  questions: SurveyQuestion[];
}

export const SURVEYS: Survey[] = [
  {
    id: "srv_001",
    title: "Consumer Shopping Habits",
    description:
      "Share your thoughts on online shopping preferences and frequency.",
    reward: 150,
    category: "Retail",
    estimatedTime: "5 min",
    questions: [
      {
        id: "q1",
        text: "How often do you shop online?",
        type: "single",
        required: true,
        options: [
          { id: "a1", text: "Daily" },
          { id: "a2", text: "A few times a week" },
          { id: "a3", text: "Once a week" },
          { id: "a4", text: "Once a month" },
          { id: "a5", text: "Rarely" },
        ],
      },
      {
        id: "q2",
        text: "Which product categories do you usually buy?",
        type: "multiple",
        required: true,
        options: [
          { id: "b1", text: "Electronics" },
          { id: "b2", text: "Clothing & Fashion" },
          { id: "b3", text: "Groceries" },
          { id: "b4", text: "Home & Kitchen" },
          { id: "b5", text: "Books & Media" },
        ],
      },
      {
        id: "q3",
        text: "What is your main reason for shopping online?",
        type: "single",
        required: true,
        options: [
          { id: "c1", text: "Convenience" },
          { id: "c2", text: "Better prices" },
          { id: "c3", text: "Wider selection" },
          { id: "c4", text: "Home delivery" },
        ],
      },
    ],
  },
  {
    id: "srv_002",
    title: "Mobile App Experience",
    description:
      "Help us improve mobile banking and fintech app usability.",
    reward: 200,
    category: "Technology",
    estimatedTime: "8 min",
    questions: [
      {
        id: "q1",
        text: "Which mobile banking apps do you use regularly?",
        type: "multiple",
        required: true,
        options: [
          { id: "a1", text: "M-Pesa" },
          { id: "a2", text: "Airtel Money" },
          { id: "a3", text: "T-Kash" },
          { id: "a4", text: "Traditional bank app" },
          { id: "a5", text: "None" },
        ],
      },
      {
        id: "q2",
        text: "On a scale of 1-5, how easy is it to navigate your main money app?",
        type: "single",
        required: true,
        options: [
          { id: "b1", text: "1 - Very difficult" },
          { id: "b2", text: "2" },
          { id: "b3", text: "3 - Neutral" },
          { id: "b4", text: "4" },
          { id: "b5", text: "5 - Very easy" },
        ],
      },
      {
        id: "q3",
        text: "What feature would you most like to see added?",
        type: "text",
        required: false,
      },
      {
        id: "q4",
        text: "Have you ever abandoned a transaction due to app issues?",
        type: "single",
        required: true,
        options: [
          { id: "d1", text: "Yes" },
          { id: "d2", text: "No" },
        ],
      },
    ],
  },
  {
    id: "srv_003",
    title: "Entertainment Preferences",
    description:
      "Tell us about your favorite streaming services and content.",
    reward: 100,
    category: "Entertainment",
    estimatedTime: "4 min",
    questions: [
      {
        id: "q1",
        text: "Which streaming platforms do you subscribe to?",
        type: "multiple",
        required: true,
        options: [
          { id: "a1", text: "Netflix" },
          { id: "a2", text: "Showmax" },
          { id: "a3", text: "YouTube Premium" },
          { id: "a4", text: "Spotify" },
          { id: "a5", text: "None" },
        ],
      },
      {
        id: "q2",
        text: "What type of content do you watch most?",
        type: "single",
        required: true,
        options: [
          { id: "b1", text: "Movies" },
          { id: "b2", text: "TV Series" },
          { id: "b3", text: "Documentaries" },
          { id: "b4", text: "Music videos" },
          { id: "b5", text: "Sports" },
        ],
      },
      {
        id: "q3",
        text: "How many hours per week do you spend streaming?",
        type: "single",
        required: true,
        options: [
          { id: "c1", text: "Less than 5 hours" },
          { id: "c2", text: "5-10 hours" },
          { id: "c3", text: "10-20 hours" },
          { id: "c4", text: "More than 20 hours" },
        ],
      },
    ],
  },
  {
    id: "srv_004",
    title: "Travel & Lifestyle",
    description:
      "Your insights on travel planning and holiday destinations.",
    reward: 180,
    category: "Travel",
    estimatedTime: "6 min",
    questions: [
      {
        id: "q1",
        text: "How often do you travel for leisure?",
        type: "single",
        required: true,
        options: [
          { id: "a1", text: "Multiple times a year" },
          { id: "a2", text: "Once a year" },
          { id: "a3", text: "Every few years" },
          { id: "a4", text: "Never" },
        ],
      },
      {
        id: "q2",
        text: "What type of travel do you prefer?",
        type: "single",
        required: true,
        options: [
          { id: "b1", text: "Domestic (within Kenya)" },
          { id: "b2", text: "Regional (East Africa)" },
          { id: "b3", text: "International" },
        ],
      },
      {
        id: "q3",
        text: "What matters most when choosing a destination?",
        type: "multiple",
        required: true,
        options: [
          { id: "c1", text: "Cost" },
          { id: "c2", text: "Safety" },
          { id: "c3", text: "Attractions" },
          { id: "c4", text: "Weather" },
          { id: "c5", text: "Family-friendly" },
        ],
      },
      {
        id: "q4",
        text: "How do you usually book your trips?",
        type: "single",
        required: true,
        options: [
          { id: "d1", text: "Travel agent" },
          { id: "d2", text: "Online booking platforms" },
          { id: "d3", text: "Direct with hotels/airlines" },
          { id: "d4", text: "Word of mouth" },
        ],
      },
    ],
  },
  {
    id: "srv_005",
    title: "Health & Wellness",
    description: "Survey on fitness habits and wellness product usage.",
    reward: 120,
    category: "Health",
    estimatedTime: "7 min",
    questions: [
      {
        id: "q1",
        text: "How often do you exercise?",
        type: "single",
        required: true,
        options: [
          { id: "a1", text: "Daily" },
          { id: "a2", text: "3-4 times a week" },
          { id: "a3", text: "1-2 times a week" },
          { id: "a4", text: "Occasionally" },
          { id: "a5", text: "Never" },
        ],
      },
      {
        id: "q2",
        text: "What wellness products do you use?",
        type: "multiple",
        required: true,
        options: [
          { id: "b1", text: "Vitamins/Supplements" },
          { id: "b2", text: "Protein shakes" },
          { id: "b3", text: "Herbal remedies" },
          { id: "b4", text: "Fitness trackers" },
          { id: "b5", text: "None" },
        ],
      },
      {
        id: "q3",
        text: "What is your primary health goal?",
        type: "single",
        required: true,
        options: [
          { id: "c1", text: "Weight loss" },
          { id: "c2", text: "Muscle building" },
          { id: "c3", text: "General fitness" },
          { id: "c4", text: "Mental wellness" },
          { id: "c5", text: "Managing a condition" },
        ],
      },
    ],
  },
];

export function getSurveyById(id: string) {
  return SURVEYS.find((s) => s.id === id);
}
