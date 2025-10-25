
import React from 'react';
import type { ShoppingListCategory } from '../types';
import { ShoppingCartIcon } from './icons';

interface ShoppingListProps {
  shoppingList: ShoppingListCategory[];
}

export const ShoppingList: React.FC<ShoppingListProps> = ({ shoppingList }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-200">
      <div className="flex items-center space-x-2 mb-6">
        <ShoppingCartIcon />
        <h2 className="text-xl font-semibold text-gray-700">Lista de Compras</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {shoppingList.map((category) => (
          <div key={category.category} className="bg-gray-50 p-4 rounded-lg border">
            <h3 className="font-bold text-indigo-600 mb-3">{category.category}</h3>
            <ul className="space-y-2">
              {category.items.map((item, index) => (
                <li key={`${item.item}-${index}`} className="flex items-start">
                  <input
                    id={`${category.category}-${index}`}
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 mt-1 cursor-pointer"
                  />
                  <label htmlFor={`${category.category}-${index}`} className="ml-3 text-sm text-gray-700 cursor-pointer">
                    {item.item} <span className="text-gray-500">({item.quantity})</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
