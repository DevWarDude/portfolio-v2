export type Balances = Readonly<{
  sender: number;
  receiver: number;
}>;

export type TransactionMode = "normal" | "fail-after-debit";

export type TransactionStatus = "committed" | "rolled-back" | "rejected";

export type TransactionResult = {
  balances: Balances;
  status: TransactionStatus;
  logs: string[];
};

export const INITIAL_BALANCES: Balances = {
  sender: 10000,
  receiver: 5000,
};

export function simulateTransfer(
  balances: Balances,
  amount: number,
  mode: TransactionMode,
): TransactionResult {
  const logs: string[] = ["VALIDATE TRANSFER"];

  if (!Number.isSafeInteger(amount) || amount <= 0) {
    return {
      balances,
      status: "rejected",
      logs: [...logs, "INVALID TRANSFER AMOUNT", "REQUEST REJECTED"],
    };
  }

  if (balances.sender < amount) {
    return {
      balances,
      status: "rejected",
      logs: [...logs, "INSUFFICIENT FUNDS", "REQUEST REJECTED"],
    };
  }

  logs.push("BEGIN TRANSACTION");

  const stagedSenderBalance = balances.sender - amount;

  logs.push(`STAGE DEBIT: ${stagedSenderBalance} NGN`);

  if (mode === "fail-after-debit") {
    logs.push("SIMULATED FAILURE");
    logs.push("ROLLBACK TRANSACTION");
    logs.push("ORIGINAL BALANCES PRESERVED");

    return {
      balances,
      status: "rolled-back",
      logs,
    };
  }

  const stagedReceiverBalance = balances.receiver + amount;

  logs.push(`STAGE CREDIT: ${stagedReceiverBalance} NGN`);
  logs.push("COMMIT TRANSACTION");

  return {
    balances: {
      sender: stagedSenderBalance,
      receiver: stagedReceiverBalance,
    },
    status: "committed",
    logs,
  };
}
