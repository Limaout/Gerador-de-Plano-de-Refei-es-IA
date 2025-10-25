import React, { useState, useCallback } from 'react';
import { MealPlanForm } from './components/MealPlanForm';
import { MealPlanDisplay } from './components/MealPlanDisplay';
import { ShoppingList } from './components/ShoppingList';
import { LoadingSpinner } from './components/LoadingSpinner';
import { LinkedInModal } from './components/LinkedInModal'; // Importa o novo modal
import { generateMealPlan } from './services/geminiService';
import type { MealPlanResponse, UserPreferences } from './types';
import { LogoIcon, SparklesIcon, ErrorIcon } from './components/icons';

const App: React.FC = () => {
  const [mealPlan, setMealPlan] = useState<MealPlanResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false); // Estado para o modal

  const handleGeneratePlan = useCallback(async (preferences: UserPreferences) => {
    setIsLoading(true);
    setError(null);
    setMealPlan(null);
    try {
      const plan = await generateMealPlan(preferences);
      setMealPlan(plan);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocorreu um erro desconhecido. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-center sm:justify-start space-x-3">
            <LogoIcon />
            <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
              Gerador de Plano de Refeições IA
            </h1>
          </div>
        </header>

        <main className="container mx-auto p-4 md:p-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
              <div className="flex items-center space-x-2 mb-4">
                <SparklesIcon />
                <h2 className="text-xl font-semibold text-gray-700">Crie seu plano de refeições personalizado</h2>
              </div>
              <p className="text-gray-600 mb-6">
                Informe suas preferências alimentares, alergias e a duração do plano. Nossa IA criará um plano delicioso e uma lista de compras organizada para você.
              </p>
              <MealPlanForm onGenerate={handleGeneratePlan} isLoading={isLoading} />
            </div>

            {isLoading && <LoadingSpinner />}

            {error && (
              <div className="mt-8 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg flex items-center" role="alert">
                <ErrorIcon />
                <div>
                  <p className="font-bold">Erro!</p>
                  <p>{error}</p>
                </div>
              </div>
            )}

            {mealPlan && (
              <div className="mt-8 space-y-8">
                <MealPlanDisplay weeklyPlan={mealPlan.weeklyPlan} />
                <ShoppingList shoppingList={mealPlan.shoppingList} />
              </div>
            )}
          </div>
        </main>
        <footer className="text-center p-4 text-gray-500 text-sm mt-8">
          <p>Desenvolvido com ❤️ e IA para seu LinkedIn.</p>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="mt-2 text-sm font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            🚀 Apresente este Projeto no LinkedIn
          </button>
        </footer>
      </div>
      {isModalOpen && <LinkedInModal onClose={() => setIsModalOpen(false)} />}
    </>
  );
};

export default App;
