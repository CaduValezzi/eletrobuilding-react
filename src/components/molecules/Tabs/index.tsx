"use client";

import React, { useState } from "react";
import { TabsProps } from "./Tabs.types";

export function Tabs({ tabs, defaultTabId }: TabsProps) {
  const [activeTab, setActiveTab] = useState<string>(
    defaultTabId || (tabs.length > 0 ? tabs[0].id : "")
  );

  if (!tabs || tabs.length === 0) return null;

  return (
    <div className="w-full">
      {/* Cabeçalho das Abas */}
      <div
        role="tablist"
        aria-label="Navegação por abas"
        className="flex border-b border-gray-200 dark:border-gray-700"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              id={`tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px focus:outline-none 
                ${
                isActive
                  ? "border-volt text-volt-dim"
                  : "border-line text-muted hover:text-volt-dim hover:border-volt"
                }
                  `}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Conteúdo das Abas */}
      <div className="py-4">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <div
              key={tab.id}
              role="tabpanel"
              id={`panel-${tab.id}`}
              aria-labelledby={`tab-${tab.id}`}
              hidden={!isActive}
              className={isActive ? "block animate-fadeIn" : "hidden"}
            >
              {tab.content}
            </div>
          );
        })}
      </div>
    </div>
  );
}
