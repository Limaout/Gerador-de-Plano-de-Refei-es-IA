import React, { useState } from 'react';
import { CloseIcon, ClipboardIcon } from './icons';

interface LinkedInModalProps {
  onClose: () => void;
}

const content = {
  description: `🚀 Acabei de finalizar um projeto full-stack incrível para o meu portfólio: um Gerador de Plano de Refeições com Inteligência Artificial!

Esta Single Page Application (S.P.A.) utiliza a API Gemini do Google para criar planos de refeições semanais personalizados e listas de compras com base nas preferências e alergias do usuário.

✅ Frontend responsivo com React, TypeScript e Tailwind CSS.
✅ Backend inteligente com a API Gemini para processamento de linguagem natural e geração de conteúdo estruturado (JSON).
✅ Foco total em UX/UI, com uma interface limpa e intuitiva.

Adoraria receber feedbacks! Dê uma olhada no projeto e me diga o que achou. 👇

#DesenvolvimentoWeb #FullStack #ReactJS #TypeScript #GeminiAPI #InteligenciaArtificial #Portfólio #UIUX`,
  technical: `**Arquitetura e Tecnologias:**

*   **Frontend:** Single Page Application (S.P.A.) construída com React e TypeScript para uma experiência de usuário rápida e tipagem segura.
*   **Estilização:** Tailwind CSS foi utilizado para uma estilização utilitária, resultando em um design responsivo e customizável com agilidade.
*   **Inteligência Artificial:** O core da aplicação é a integração com a API Gemini (@google/genai). A IA é responsável por interpretar as preferências do usuário e gerar um plano de refeições e lista de compras em formato JSON estruturado, utilizando a funcionalidade de 'responseSchema'.
*   **Estado e Componentização:** A aplicação segue uma arquitetura de componentes bem definida, gerenciando o estado localmente com os hooks do React (useState, useCallback) para uma lógica clara e performática.
*   **Tratamento de Erros:** Implementado tratamento de erros robusto para chamadas de API, fornecendo feedback claro ao usuário em caso de falhas ou bloqueios de segurança da API.`,
  roadmap: `**Roadmap de Funcionalidades Futuras:**

*   **Autenticação de Usuários:** Permitir que usuários criem contas para salvar e revisitar seus planos de refeições.
*   **Banco de Dados:** Integração com um banco de dados (ex: Firebase/Supabase) para persistir os dados dos usuários e seus planos.
*   **Análise Nutricional:** Utilizar a IA para adicionar informações nutricionais (calorias, macros) a cada refeição.
*   **Opção de "Favoritos":** Possibilitar que os usuários salvem refeições ou planos inteiros que eles gostaram.
*   **Exportar para PDF:** Adicionar uma funcionalidade para exportar o plano de refeições e a lista de compras para um arquivo PDF.`,
  video: `**Roteiro para Vídeo Curto (Reels/Shorts):**

1.  **(0-2s) Tela Inicial:** Comece mostrando a tela principal da aplicação com o título "Gerador de Plano de Refeições IA".
2.  **(2-5s) Preenchendo o Formulário:** Grave a tela enquanto você preenche rapidamente as preferências. Ex: "Dieta vegetariana, sem lactose, para 5 dias".
3.  **(5-7s) Clicando em "Gerar":** Dê um zoom no botão "Gerar Plano de Refeições" e clique nele. Mostre o spinner de carregamento por um instante.
4.  **(7-12s) Revelando o Plano:** Mostre o plano de refeições gerado, rolando a tela para baixo para exibir os diferentes dias e refeições de forma dinâmica.
5.  **(12-15s) Mostrando a Lista de Compras:** Role a tela até a lista de compras categorizada. Marque e desmarque alguns itens para mostrar a interatividade.
6.  **(15-18s) Chamada para Ação (CTA):** Termine com um texto na tela: "Criei isso com React e a API Gemini do Google! O que achou?".`,
};

const InfoSection: React.FC<{ title: string; content: string; sectionKey: string; onCopy: (text: string, key: string) => void; copiedKey: string | null }> = ({ title, content, sectionKey, onCopy, copiedKey }) => (
  <div className="border-b border-gray-200 pb-4 mb-4">
    <div className="flex justify-between items-center mb-2">
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      <button
        onClick={() => onCopy(content, sectionKey)}
        className="flex items-center text-sm font-medium px-3 py-1 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
      >
        <ClipboardIcon />
        {copiedKey === sectionKey ? 'Copiado!' : 'Copiar'}
      </button>
    </div>
    <div className="text-sm text-gray-600 whitespace-pre-wrap bg-gray-50 p-3 rounded-md">
      <code>{content}</code>
    </div>
  </div>
);


export const LinkedInModal: React.FC<LinkedInModalProps> = ({ onClose }) => {
    const [copiedSection, setCopiedSection] = useState<string | null>(null);

    const handleCopy = (text: string, key: string) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopiedSection(key);
            setTimeout(() => setCopiedSection(null), 2000); // Reset after 2 seconds
        });
    };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        <header className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">🚀 Kit de Mídia para o LinkedIn</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <CloseIcon />
          </button>
        </header>
        <main className="p-6 overflow-y-auto">
            <InfoSection title="Descrição para o Post" content={content.description} sectionKey="desc" onCopy={handleCopy} copiedKey={copiedSection} />
            <InfoSection title="Explicação Técnica" content={content.technical} sectionKey="tech" onCopy={handleCopy} copiedKey={copiedSection} />
            <InfoSection title="Roadmap do Projeto" content={content.roadmap} sectionKey="road" onCopy={handleCopy} copiedKey={copiedSection} />
            <InfoSection title="Roteiro para Vídeo" content={content.video} sectionKey="vid" onCopy={handleCopy} copiedKey={copiedSection} />
        </main>
      </div>
    </div>
  );
};
