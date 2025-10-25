
import React, { useState } from 'react';
import type { UserPreferences } from '../types';

interface MealPlanFormProps {
  onGenerate: (preferences: UserPreferences) => void;
  isLoading: boolean;
}

export const MealPlanForm: React.FC<MealPlanFormProps> = ({ onGenerate, isLoading }) => {
  const [diet, setDiet] = useState<string>('Balanceada, com muitas verduras e proteínas magras');
  const [allergies, setAllergies] = useState<string>('');
  const [days, setDays] = useState<number>(7);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({ diet, allergies, days });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="diet" className="block text-sm font-medium text-gray-700 mb-1">
          Preferências Alimentares
        </label>
        <input
          type="text"
          id="diet"
          value={diet}
          onChange={(e) => setDiet(e.target.value)}
          className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="Ex: Vegetariana, Low-carb, sem glúten"
        />
      </div>
      <div>
        <label htmlFor="allergies" className="block text-sm font-medium text-gray-700 mb-1">
          Alergias (separadas por vírgula)
        </label>
        <input
          type="text"
          id="allergies"
          value={allergies}
          onChange={(e) => setAllergies(e.target.value)}
          className="block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
          placeholder="Ex: Amendoim, frutos do mar, lactose"
        />
      </div>
      <div>
        <label htmlFor="days" className="block text-sm font-medium text-gray-700 mb-1">
          Número de Dias
        </label>
        <select
          id="days"
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
          className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
        >
          <option value={1}>1 Dia</option>
          <option value={3}>3 Dias</option>
          <option value={5}>5 Dias</option>
          <option value={7}>7 Dias</option>
        </select>
      </div>
      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? 'Gerando Plano...' : 'Gerar Plano de Refeições'}
        </button>
      </div>
    </form>
  );
};
