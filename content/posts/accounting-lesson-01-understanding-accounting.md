---
title: 'Lesson 1: Understanding accounting'
description: >-
  What accounting records, why businesses need it, and how assets, liabilities,
  and equity satisfy the accounting equation—plus how that maps to a NetSuite
  chart of accounts.
date: '2026-12-01'
tags:
  - Accounting
kind: course
course: accounting
featured: true
---
## 1. What exactly is accounting?

Imagine you start a small company called ABC Technologies.

You provide software development services to customers.

During your first month:

- You invest 5,00,000 of your own money.
- You purchase laptops worth 1,00,000.
- You rent an office for 20,000.
- A customer pays you 1,50,000 for your services.
- You pay an employee 30,000.

Now, think about these questions:

1. How much money does your company currently have?
2. How much is your company worth?
3. How much profit did your company make?
4. Does your company owe anyone money?
5. Does anyone owe your company money?

You cannot answer these questions reliably just by looking at your bank account.

That's where accounting comes in.

**Accounting is the process of recording, classifying, summarizing and reporting financial transactions of a business.**

In simple terms, accounting helps a business understand:

- What it owns.
- What it owes.
- How much it earns.
- How much it spends.
- Whether it is making a profit or loss.

### Why this matters in NetSuite

NetSuite is not just a place where you create records and execute scripts.

It is also an accounting system.

For example, when you create a Vendor Bill, NetSuite needs to understand:

- Which expense or asset account should be affected?
- How much does the company owe the vendor?
- What happens to the General Ledger?

Understanding accounting helps you understand why NetSuite behaves the way it does.

---

## 2. The three fundamental building blocks

Before learning debit and credit, you must understand three concepts.

### A. Assets – What the company owns

Assets are resources owned or controlled by a business that provide economic value.

Examples:

- **Cash** — Money available to the company.
- **Equipment** — Laptops, computers and machinery.
- **Inventory** — Goods available for sale.
- **Accounts receivable** — Money customers owe the company.

In NetSuite, examples of asset accounts include:

- Bank Account
- Accounts Receivable
- Inventory Asset
- Fixed Assets

### B. Liabilities – What the company owes

Liabilities are financial obligations that a company must pay to someone else.

Examples:

- Vendor Bills that haven't been paid.
- Bank loans.
- Outstanding salaries.
- Taxes payable.

Imagine you purchase 50,000 worth of inventory from a vendor but agree to pay after 30 days.

You now owe the vendor 50,000.

That amount is a liability.

In NetSuite, a common example is **Accounts Payable**.

### C. Equity – The owner's share of the business

Equity represents the residual interest in the business after deducting liabilities from assets.

Imagine:

- Your company owns assets worth 10,00,000.
- Your company owes 3,00,000.

The remaining 7,00,000 represents equity.

Don't worry about all the technical terminology yet. We'll explore it in detail later.

---

## 3. The most important accounting equation

**Assets = Liabilities + Equity**

| | Meaning |
| --- | --- |
| Assets | What the company owns |
| Liabilities | What the company owes |
| Equity | The owner's share after liabilities |

### Example

Suppose you start a business with 5,00,000 of your own money.

| Particulars | Amount |
| --- | ---: |
| Cash (asset) | 5,00,000 |
| Loan (liability) | 0 |
| Owner's capital (equity) | 5,00,000 |

Therefore:

5,00,000 = 0 + 5,00,000

Now suppose you borrow another 2,00,000 from a bank.

| Particulars | Amount |
| --- | ---: |
| Cash (asset) | 7,00,000 |
| Loan (liability) | 2,00,000 |
| Owner's capital (equity) | 5,00,000 |

7,00,000 = 2,00,000 + 5,00,000

The equation still balances.

**Important takeaway:** Every financial transaction must maintain this accounting equation.

This is one of the fundamental principles behind double-entry accounting, which we'll study in Lesson 2.

---

## 4. Let's connect this to NetSuite

Imagine you're creating a NetSuite company from scratch.

One of the first accounting structures you'll encounter is the **Chart of Accounts (COA)**.

It is essentially a list of all the financial accounts used by the company.

For example:

| Account | Account type |
|---|---|
| HDFC Bank | Bank |
| Accounts Receivable | Accounts Receivable |
| Inventory Asset | Other Current Asset |
| Office Equipment | Fixed Asset |
| Accounts Payable | Accounts Payable |
| Owner's Capital | Equity |

Whenever a transaction is posted, NetSuite updates the relevant accounts in the General Ledger.

We'll eventually understand how SuiteScript can retrieve these transactions and their GL Impact.

---

## 5. Practice exercise

A company has these transactions:

1. The owner invests 10,00,000 into the business.
2. The company takes a bank loan of 5,00,000.
3. The company purchases laptops worth 2,00,000 using cash.
4. The company purchases inventory worth 1,00,000 from a vendor on credit.

```exercise
{
  "title": "Lesson 1 knowledge check",
  "questions": [
    {
      "prompt": "The 10,00,000 invested by the owner is classified as:",
      "choices": [
        "Asset",
        "Liability",
        "Equity",
        "Expense"
      ],
      "answer": 2,
      "explanation": "The owner's investment is equity—the owner's claim in the business. Cash received is the asset."
    },
    {
      "prompt": "The 5,00,000 bank loan is classified as:",
      "choices": [
        "Revenue",
        "Liability",
        "Equity",
        "Expense"
      ],
      "answer": 1,
      "explanation": "The company must repay the bank, so loan payable is a liability."
    },
    {
      "prompt": "Laptops purchased for 2,00,000 are classified as:",
      "choices": [
        "Fixed asset",
        "Revenue",
        "Liability",
        "Accounts receivable"
      ],
      "answer": 0,
      "explanation": "Equipment used over multiple periods is generally a fixed asset."
    },
    {
      "prompt": "Inventory purchased on credit increases which two account categories?",
      "choices": [
        "Assets and liabilities",
        "Assets and equity",
        "Expenses and revenue",
        "Liabilities and equity"
      ],
      "answer": 0,
      "explanation": "Inventory is an asset; the unpaid vendor bill increases accounts payable, a liability."
    }
  ]
}
```
