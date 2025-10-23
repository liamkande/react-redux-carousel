import React, { createContext, useContext, useReducer, ReactNode } from "react";
import { Card, CardState, CardContextType } from "./types/card";

// Initial state
const getInitialState = (): CardState => {
  try {
    const saved = localStorage.getItem("cardState");
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error("Failed to load state from localStorage:", error);
  }

  return {
    cards: [],
  };
};

// Action types
type CardAction =
  | { type: "ADD_CARD"; payload: Card }
  | { type: "SET_ACTIVE_CARD"; payload: string }
  | { type: "UPDATE_CARD_NAME"; payload: { id: string; name: string } }
  | { type: "DELETE_CARD"; payload: string };

// Reducer
const cardReducer = (state: CardState, action: CardAction): CardState => {
  const newState = structuredClone(state);
  switch (action.type) {
    case "ADD_CARD":
      break;
    case "SET_ACTIVE_CARD":
      const newActiveCard = newState.cards.find(
        (card) => card.id === action.payload
      );
      if (newActiveCard) {
        newState.activeCard = newActiveCard;
      }
      break;
    case "UPDATE_CARD_NAME":
      break;
    case "DELETE_CARD":
      break;
    default:
      return state;
  }
  return newState;
};

// Create context
const CardContext = createContext<CardContextType | undefined>(undefined);

// Provider component
export const CardProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(cardReducer, getInitialState());

  // Actions
  const actions = {
    addCard: (card: Card) => {
      dispatch({ type: "ADD_CARD", payload: card });
    },
    setActiveCard: (cardId: string) => {
      dispatch({ type: "SET_ACTIVE_CARD", payload: cardId });
    },
    updateCardName: (id: string, name: string) => {
      dispatch({ type: "UPDATE_CARD_NAME", payload: { id, name } });
    },
    deleteCard: (cardId: string) => {
      dispatch({ type: "DELETE_CARD", payload: cardId });
    },
  };

  const value: CardContextType = {
    state,
    actions,
  };

  return <CardContext.Provider value={value}>{children}</CardContext.Provider>;
};

// Custom hook to use the context
export const useCardContext = (): CardContextType => {
  const context = useContext(CardContext);
  if (context === undefined) {
    throw new Error("useCardContext must be used within a CardProvider");
  }
  return context;
};

// Selector hooks for convenience
export const useCards = (): Card[] => {
  const { state } = useCardContext();
  return state.cards;
};

export const useActiveCardId = (): string | undefined => {
  const { state } = useCardContext();
  return state?.activeCard?.id;
};

export const useActiveCard = (): Card | undefined => {
  const { state } = useCardContext();
  return state?.activeCard;
};
