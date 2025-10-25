
import React from 'react';
import type { DailyPlan } from '../types';
import { CalendarIcon, SunriseIcon, SunIcon, MoonIcon } from './icons';

interface MealCardProps {
  title: string;
  mealName: string;
  description: string;
  icon: React.ReactNode;
}

const MealCard: React.FC<MealCardProps> = ({ title, mealName, description, icon }) => (
  <div className="flex-1 min-w-[200px] bg-gray-50 p-4 rounded-lg border">
    <div className="flex items-center text-gray-500 mb-2">
      {icon}
      <h4 className="ml-2 font-semibold text-sm">{title}</h4>
    </div>
    <p className="font-bold text-gray-800">{mealName}</p>
    <p className="text-sm text-gray-600 mt-1">{description}</p>
  </div>
);

interface MealPlanDisplayProps {
  weeklyPlan: DailyPlan[];
}

export const MealPlanDisplay: React.FC<MealPlanDisplayProps> = ({ weeklyPlan }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
      <div className="flex items-center space-x-2 mb-6">
        <CalendarIcon />
        <h2 className="text-xl font-semibold text-gray-700">Seu Plano Semanal</h2>
      </div>
      <div className="space-y-6">
        {weeklyPlan.map((dailyPlan) => (
          <div key={dailyPlan.day}>
            <h3 className="text-lg font-semibold text-indigo-600 mb-3">{dailyPlan.day}</h3>
            <div className="flex flex-wrap gap-4">
              <MealCard title="Café da Manhã" mealName={dailyPlan.breakfast.name} description={dailyPlan.breakfast.description} icon={<SunriseIcon />} />
              <MealCard title="Almoço" mealName={dailyPlan.lunch.name} description={dailyPlan.lunch.description} icon={<SunIcon />} />
              <MealCard title="Jantar" mealName={dailyPlan.dinner.name} description={dailyPlan.dinner.description} icon={<MoonIcon />} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
