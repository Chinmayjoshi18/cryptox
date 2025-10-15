import { useEffect } from 'react';
import { useTradingStore } from '../store/useTradingStore';
import { useTradingModeStore } from '../store/useTradingModeStore';

export function useKeyboardShortcuts() {
  const { setOrderType, setOrderSide } = useTradingStore();
  const { mode, setMode } = useTradingModeStore();

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Ignore if user is typing in an input field
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      // Check for modifier keys
      const ctrl = event.ctrlKey || event.metaKey;
      const shift = event.shiftKey;

      // Trading shortcuts
      switch (event.key.toLowerCase()) {
        // Order types
        case 'l':
          if (ctrl) {
            event.preventDefault();
            setOrderType('limit');
          }
          break;
        case 'm':
          if (ctrl) {
            event.preventDefault();
            setOrderType('market');
          }
          break;
        case 's':
          if (ctrl && shift) {
            event.preventDefault();
            setOrderType('stop-limit');
          }
          break;

        // Order sides
        case 'b':
          if (ctrl) {
            event.preventDefault();
            setOrderSide('buy');
          }
          break;
        case 'v':
          if (ctrl) {
            event.preventDefault();
            setOrderSide('sell');
          }
          break;

        // Trading mode toggle
        case 'f':
          if (ctrl) {
            event.preventDefault();
            setMode(mode === 'spot' ? 'futures' : 'spot');
          }
          break;

        // Quick percentage amounts
        case '1':
          if (ctrl) {
            event.preventDefault();
            // Trigger 25% button
            const button = document.querySelector('[data-percentage="25"]');
            if (button instanceof HTMLButtonElement) button.click();
          }
          break;
        case '2':
          if (ctrl) {
            event.preventDefault();
            // Trigger 50% button
            const button = document.querySelector('[data-percentage="50"]');
            if (button instanceof HTMLButtonElement) button.click();
          }
          break;
        case '3':
          if (ctrl) {
            event.preventDefault();
            // Trigger 75% button
            const button = document.querySelector('[data-percentage="75"]');
            if (button instanceof HTMLButtonElement) button.click();
          }
          break;
        case '4':
          if (ctrl) {
            event.preventDefault();
            // Trigger 100% button
            const button = document.querySelector('[data-percentage="100"]');
            if (button instanceof HTMLButtonElement) button.click();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [setOrderType, setOrderSide, mode, setMode]);
}
