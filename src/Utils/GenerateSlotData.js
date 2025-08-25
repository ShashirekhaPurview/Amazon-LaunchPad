// Utility to generate slots for a given Launch Pad with your exact rules
export function generateSlotData(padId) {
  const slots = [];
  for (let row = 1; row <= 5; row++) {
    for (let col = 1; col <= 4; col++) {
      const slotId = `${row}-${col}`;
      let status = 'completed';
      let hasHuman = false;

      if (padId === 'A' && row === 2 && col === 2) {
        status = 'error';
      } else if (padId === 'A' && row === 2 && col === 4) {
        hasHuman = true;
      } else if (padId === 'A' && row === 4 && col === 4) {
        status = 'empty';
      } else if (padId === 'A' && row === 1 && col === 4) {
        status = 'unloading';
      } else if (padId === 'B' && row === 2 && col === 2) {
        status = 'error';
      } else if (padId === 'B' && row === 3 && col === 4) {
        hasHuman = true;
      } else if (padId === 'B' && row === 1 && col === 4) {
        status = 'unloading';
      } else if (padId === 'C' && row === 2 && col === 2) {
        status = 'error';
      } else if (padId === 'C' && row === 1 && col === 4) {
        status = 'unloading';
      }

      slots.push({
        id: slotId,
        status,
        hasHuman,
        row,
        col
      });
    }
  }
  return slots;
}
