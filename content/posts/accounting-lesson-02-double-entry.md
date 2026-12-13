---
title: 'Lesson 2: Double-entry accounting'
description: >-
  Every transaction hits at least two accounts, debits must equal credits, and
  the DEAD / CLIC rules that govern normal balances.
date: '2026-12-02'
tags:
  - Accounting
kind: course
course: accounting
featured: false
---
## 2. What is double-entry accounting?

Imagine your company purchases a laptop for 50,000 using money from its bank account.

Two things happen simultaneously:

1. The company receives a laptop worth 50,000.
2. The company's bank balance decreases by 50,000.

If you record only the laptop purchase but ignore the reduction in bank balance, your accounting records will be incorrect.

This is the fundamental idea behind **Double-Entry Accounting**.

Every financial transaction affects at least two accounts, and the total debit amount must equal the total credit amount.

### Let's visualize it

Pay **50,000** cash for a laptop. Value moves from bank to equipment—total assets stay the same.

<div class="ledger-visual" aria-label="Laptop purchase: bank down, equipment up">
<div class="ledger-visual-row">
<article class="ledger-visual-card ledger-visual-card--up">
<p class="ledger-visual-label">Computer equipment</p>
<p class="ledger-visual-value">+50,000</p>
<p class="ledger-visual-note">Asset increases → debit</p>
</article>
<span class="ledger-visual-arrow" aria-hidden="true">↔</span>
<article class="ledger-visual-card ledger-visual-card--down">
<p class="ledger-visual-label">Bank</p>
<p class="ledger-visual-value">−50,000</p>
<p class="ledger-visual-note">Asset decreases → credit</p>
</article>
</div>
<p class="ledger-visual-caption">One asset replaces another. Cash did not “disappear”—it became equipment.</p>
</div>

Notice that buying equipment does not simply mean money is spent. One asset increases while another asset decreases.

That is why every transaction has two sides.

## 3. Understanding Debit (Dr.) and Credit (Cr.)

This is probably the most confusing part for beginners.

Let's clear up one misconception first:

**Debit does not always mean money coming in, and Credit does not always mean money going out.**

Debit and Credit simply represent the two sides of an accounting entry.

- **Debit (Dr.):** Left side of an account.
- **Credit (Cr.):** Right side of an account.

Think of them as two columns in an accounting record.

Every journal entry has a debit line and a credit line:

- **Debit** — left side of the account
- **Credit** — right side of the account

### 4. The golden rules you need to learn

For now, remember this table:

| Account type | Increases with | Decreases with |
|---|---|---|
| Assets | Debit | Credit |
| Expenses | Debit | Credit |
| Liabilities | Credit | Debit |
| Equity | Credit | Debit |
| Revenue | Credit | Debit |

This is extremely important. You'll use it throughout your NetSuite career.

A useful memory trick:

**DEAD and CLIC**

- **D**ebit increases **E**xpenses and **A**ssets.
- **C**redit increases **L**iabilities, **I**ncome (Revenue) and **C**apital (Equity).

These are the normal rules for the main account types.

---

## 5. Let's create your first Journal Entry

Imagine ABC Technologies receives 5,00,000 from its owner to start the business.

What happens?

- Cash increases by 5,00,000.
- Owner's Capital increases by 5,00,000.

From our rules:

- Assets increase through Debit.
- Equity increases through Credit.

Therefore:

**Journal entry — owner investment (5,00,000)**

| Account | Debit | Credit |
| --- | ---: | ---: |
| Cash / bank | 5,00,000 | — |
| Owner's capital | — | 5,00,000 |
| **Total** | **5,00,000** | **5,00,000** |

Why is it balanced?

Because:

\text{Total Debit} = \text{Total Credit}

This is a rule that must hold for a properly balanced journal entry.

### Another example: Purchasing equipment

The company purchases a laptop worth 50,000 using its bank account.

| Account | Debit | Credit |
|---|---:|---:|
| Computer Equipment | 50,000 | — |
| Bank | — | 50,000 |
| **Total** | **50,000** | **50,000** |

Notice something interesting:

- Computer Equipment is debited because an asset increased.
- Bank is credited because an asset decreased.

Both accounts are assets, but one is debited and the other is credited.

This is why you should never memorize that debit means incoming money and credit means outgoing money.

---

## 6. How does this work in NetSuite?

Now let's connect this to your development work.

In NetSuite, a Journal Entry is a transaction record that allows you to post debit and credit amounts to accounts.

For example, if you create a Journal Entry for the laptop purchase:

**NetSuite journal entry (illustrative)**

| Field | Value |
| --- | --- |
| Date | 07-Dec-2026 |
| Currency | INR |
| Memo | Laptop purchase |

| Account | Debit | Credit |
| --- | ---: | ---: |
| Computer equipment | 50,000 | 0 |
| HDFC bank | 0 | 50,000 |
| **Total** | **50,000** | **50,000** |

When this transaction is posted, NetSuite updates the General Ledger balances of the respective accounts.

As a developer, you'll encounter this information when working with:

- `record.Type.JOURNAL_ENTRY`
- `N/record`
- Transaction searches.
- Transaction accounting lines.
- GL Impact.

One important distinction: You don't always need to create a Journal Entry manually. Standard NetSuite transactions such as Vendor Bills, Customer Invoices and Payments generate their own accounting impact when posted.

We'll explore that in later lessons.

---

## 7. Your practice exercise

For each scenario, pick the correct debit and credit accounts.

```exercise
{
  "title": "Lesson 2 assessment",
  "questions": [
    {
      "prompt": "A company receives 1,00,000 from a customer against an outstanding invoice. What is the correct entry?",
      "choices": [
        "Debit bank; credit accounts receivable",
        "Debit accounts receivable; credit bank",
        "Debit revenue; credit bank",
        "Debit bank; credit revenue"
      ],
      "answer": 0,
      "explanation": "Cash increases (debit) and accounts receivable decreases (credit). Revenue was already recorded on the invoice."
    },
    {
      "prompt": "A company receives a bank loan of 3,00,000. Which account is credited?",
      "choices": [
        "Bank",
        "Expense",
        "Loan payable",
        "Accounts receivable"
      ],
      "answer": 2,
      "explanation": "Loan payable is a liability; liabilities increase with a credit. Bank is debited for the cash received."
    },
    {
      "prompt": "A company pays 20,000 in office rent from its bank account. What is the correct entry?",
      "choices": [
        "Debit bank; credit rent expense",
        "Debit rent expense; credit bank",
        "Debit accounts payable; credit revenue",
        "Debit equipment; credit bank"
      ],
      "answer": 1,
      "explanation": "Rent expense increases with a debit; bank decreases with a credit."
    }
  ]
}
```

## 8. What you should remember from Lesson 2

Before you move on, these five ideas should feel solid:

1. Every transaction affects at least two accounts.
2. Total debit must equal total credit.
3. Assets and expenses normally increase with debit.
4. Liabilities, equity, and revenue normally increase with credit.
5. Debit and credit label sides of an entry—they do not always mean cash in or cash out.

Use **Next lesson** at the bottom of the page when you are comfortable choosing debit and credit accounts. Lesson 3 covers journal entries and the general ledger.
