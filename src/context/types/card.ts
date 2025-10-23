export type Card = {
  id: string;
  name: string;
};

export type CardState = {
  activeCard?: Card;
  cards: Card[];
};

export type CardContextType = {
  state: CardState;
  actions: {
    addCard: (card: Card) => void;
    setActiveCard: (cardId: string) => void;
    updateCardName: (id: string, name: string) => void;
    deleteCard: (cardId: string) => void;
  };
};
