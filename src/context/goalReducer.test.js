import { describe, it, expect } from 'vitest';
import { goalReducer } from './GoalContext';

const goal = {
  id: 'a',
  name: 'Laptop',
  targetAmount: 1000,
  currentAmount: 300,
  currency: 'USD',
  transactions: [{ id: 't1', type: 'deposit', amount: 300 }],
};
const state = (overrides) => ({
  goals: [{ ...goal, ...overrides }],
  trash: [],
});

describe('goalReducer', () => {
  it('converts savings and records when the currency changes', () => {
    const next = goalReducer(state(), {
      type: 'EDIT_GOAL',
      payload: { id: 'a', updates: { currency: 'KHR', targetAmount: 4100000 } },
    });
    expect(next.goals[0]).toMatchObject({
      currency: 'KHR',
      targetAmount: 4100000,
      currentAmount: 1230000,
    });
    expect(next.goals[0].transactions[0].amount).toBe(1230000);
  });

  it('leaves amounts alone when the currency stays the same', () => {
    const next = goalReducer(state(), {
      type: 'EDIT_GOAL',
      payload: { id: 'a', updates: { name: 'New', currency: 'USD' } },
    });
    expect(next.goals[0].currentAmount).toBe(300);
  });

  it('keeps decimals exact on deposit and withdraw', () => {
    const payload = { goalId: 'a', amount: 0.1, transaction: { id: 't2' } };
    const added = goalReducer(state({ currentAmount: 0.7 }), {
      type: 'DEPOSIT',
      payload,
    });
    expect(added.goals[0].currentAmount).toBe(0.8);
    const taken = goalReducer(state({ currentAmount: 0.3 }), {
      type: 'WITHDRAW',
      payload,
    });
    expect(taken.goals[0].currentAmount).toBe(0.2);
  });
});
