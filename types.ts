
export type TimeFilter = '3 Days' | '7 Days' | '10 Days' | '30 Days';

export interface TransactionData {
    purchases: { count: number; amount: string };
    redemptions: { count: number; amount: string };
    rejected: { count: number; amount: string };
    sipRejected: { count: number; amount: string };
    newSip: { count: number; amount: string };
}
