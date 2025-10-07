"use client";

import {
  fetchAddressTransactions,
  type FetchAddressTransactionsResponse,
} from "@/lib/fetch-address-transactions";
import { TransactionDetail } from "./txn-details";
import { useState } from "react";

interface TransactionsListProps {
  address: string;
  transactions: FetchAddressTransactionsResponse;
}

export function TransactionsList({
  address,
  transactions,
}: TransactionsListProps) {
  const [allTxns, setAllTxns] = useState(transactions);
  const [loading, setLoading] = useState(false);

  // Load another 20 txns
  async function loadMoreTxns() {
    setLoading(true);
    try {
      // The new offset to fetch transaction is the offset we used
      // in the last request + the number of txns we fetched previously
      // e.g. if initially we fetched offset = 0 with limit = 20
      // the new offset would be 0 + 20 = 20 to fetch transactions
      // 20 to 40
      const newTxns = await fetchAddressTransactions({
        address,
        offset: allTxns.offset + allTxns.limit,
      });

      setAllTxns({
        ...newTxns,
        results: [...allTxns.results, ...newTxns.results],
      });
    } catch (error) {
      console.error("Error loading more transactions:", error);
      alert("Failed to load more transactions. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const hasMoreTransactions = allTxns.results.length < allTxns.total;

  if (allTxns.results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-12 border rounded-md border-gray-800">
        <p className="text-xl text-gray-400">No transactions found</p>
        <p className="text-sm text-gray-500">
          This address hasn't made any transactions yet
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col border rounded-md divide-y border-gray-800 divide-gray-800">
        {allTxns.results.map((tx) => (
          <div key={tx.tx.tx_id}>
            <TransactionDetail result={tx} />
          </div>
        ))}
      </div>
      {hasMoreTransactions && (
        <button
          type="button"
          className="px-4 py-2 rounded-lg w-fit border border-gray-800 mx-auto text-center hover:bg-gray-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={loadMoreTxns}
          disabled={loading}
        >
          {loading ? "Loading..." : "Load More"}
        </button>
      )}
      {!hasMoreTransactions && allTxns.results.length > 0 && (
        <p className="text-center text-gray-500 text-sm">
          No more transactions to load
        </p>
      )}
    </div>
  );
}
