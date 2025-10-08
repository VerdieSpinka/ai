import { useState } from 'react';

export const useBalance = () => {
  // TODO: Replace with actual API call to fetch user balance
  const [balance] = useState("100");

  return { balance };
};
