---
title: 'Lesson 3: Journal entries and the general ledger'
description: >-
  How journal entries are posted into account ledgers, how balances build, and
  where NetSuite surfaces GL impact on transactions.
date: '2026-12-03'
tags:
  - Accounting
kind: course
course: accounting
featured: false
---
## 1. What is a Journal Entry?

A **Journal Entry (JE)** is the formal accounting record of a financial transaction.

It tells us three things:

- Which accounts are affected?
- Which accounts are debited and credited?
- By how much?

Let's take a simple example.

A company purchases a laptop for 50,000 and pays through its bank account.

The accounting entry is:

| Account | Debit | Credit |
|---|---:|---:|
| Computer Equipment | 50,000 | — |
| Bank | — | 50,000 |
| **Total** | **50,000** | **50,000** |

Why?

- Computer Equipment increases → Debit.
- Bank balance decreases → Credit.

This is a Journal Entry.

## 2. What is a General Ledger (GL)?

Imagine a company has hundreds of transactions every day.

It purchases laptops, pays salaries, receives customer payments, pays vendors, and sells products.

The company needs a way to see the complete history and current balance of each account.

That's the purpose of the **General Ledger (GL)**.

A General Ledger is the collection of all account-wise transaction records.

For example, suppose the company has these transactions:

1. Owner invests 5,00,000.
2. Company purchases equipment for 50,000.
3. Company pays rent of 20,000.

The Bank account's ledger might look like this:

**Bank Account — General Ledger**

| Transaction | Debit | Credit | Balance |
|---|---:|---:|---:|
| Owner investment | 5,00,000 | — | 5,00,000 |
| Equipment purchase | — | 50,000 | 4,50,000 |
| Rent payment | — | 20,000 | 4,30,000 |

The General Ledger lets us see that the remaining bank balance, based on these transactions, is 4,30,000.

## 3. Difference between Journal Entry and General Ledger

Think of it this way:

1. **Business transaction** — The company purchases equipment for 50,000.
2. **Journal entry** — Debit equipment 50,000; credit bank 50,000.
3. **General ledger** — The entry updates the equipment and bank account balances.

In short:

- **Journal entry** — records the transaction.
- **General ledger** — organizes transactions account by account.

## 4. How does this work in NetSuite?

This is where accounting becomes particularly relevant to your development work.

In NetSuite:

- **Chart of Accounts:** Defines the accounts, such as Bank, Accounts Receivable, Sales Revenue, and Rent Expense.
- **Transactions:** Vendor Bills, Invoices, Payments, and other transactions generate accounting impact.
- **General Ledger:** Stores the resulting accounting activity.
- **GL Impact:** Shows which accounts were debited and credited by a transaction.

For example, when you create and approve a Vendor Bill for 30,000:

| Account | Debit | Credit |
|---|---:|---:|
| Expense | 30,000 | — |
| Accounts Payable | — | 30,000 |

You can open that Vendor Bill in NetSuite and view its **GL Impact**.

This is important when writing SuiteScript because creating or updating a transaction can affect the accounting records. You should understand the resulting GL impact, not just the transaction fields.

## 5. One important concept: A transaction doesn't always mean an immediate GL impact

For example, creating a Sales Order generally does not post revenue to the General Ledger.

When the transaction progresses to an Invoice, NetSuite generally records the accounting impact.

So remember:

- Sales Order → Usually no GL impact.
- Invoice → Generally creates GL impact.
- Customer Payment → Records cash received and reduces Accounts Receivable.

We'll explore these business processes in detail later.

---

## 6. Practice exercise

```exercise
{
  "title": "Lesson 3 quiz",
  "questions": [
    {
      "prompt": "A company pays 10,000 for electricity from its bank account. Which account is debited?",
      "choices": [
        "Bank",
        "Electricity expense",
        "Accounts payable"
      ],
      "answer": 1,
      "explanation": "Expense increases with a debit; bank decreases with a credit."
    },
    {
      "prompt": "What is the main purpose of the general ledger?",
      "choices": [
        "To create customer invoices",
        "To organize all transactions account-wise",
        "To store customer contact details"
      ],
      "answer": 1,
      "explanation": "The GL is the running history and balance of each account."
    },
    {
      "prompt": "A company receives a vendor bill for 25,000 for office supplies. Which entry is generally correct?",
      "choices": [
        "Debit accounts payable; credit expense",
        "Debit expense; credit accounts payable",
        "Debit bank; credit revenue"
      ],
      "answer": 1,
      "explanation": "Expense increases (debit); the amount owed to the vendor increases (credit)."
    }
  ]
}
```
