export function calculatePortfolio(initialCapital: number, investorType: string) {
  let allocation = { stocks: 0, bonds: 0, cash: 0 };

  if (investorType === 'active') {
    allocation = {
      stocks: initialCapital * 0.6,
      bonds: initialCapital * 0.3,
      cash: initialCapital * 0.1,
    };
  } else {
    allocation = {
      stocks: initialCapital * 0.3,
      bonds: initialCapital * 0.5,
      cash: initialCapital * 0.2,
    };
  }

  return allocation;
}