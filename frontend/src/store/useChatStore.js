import { create } from 'zustand';

export const useChatStore = create((set) => ({
  isOpen: false,
  activeSeller: null,
  activeProduct: null,
  messages: [],
  
  openChat: (seller, product) => set({
    isOpen: true,
    activeSeller: seller,
    activeProduct: product,
    // Provide some mock initial messages for the prototype
    messages: [
      { id: 1, senderId: 'seller', text: `Hi there! I see you are interested in the ${product?.title}. Let me know if you have any questions.`, timestamp: new Date(Date.now() - 60000).toISOString() }
    ]
  }),
  
  closeChat: () => set({ isOpen: false }),
  
  sendMessage: (text) => set((state) => ({
    messages: [...state.messages, {
      id: Date.now(),
      senderId: 'me', // Represents the current logged in user
      text: text,
      timestamp: new Date().toISOString()
    }]
  }))
}));
