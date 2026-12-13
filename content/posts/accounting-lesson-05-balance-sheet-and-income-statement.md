---
title: 'Lesson 5: Balance sheet and income statement'
description: >-
  Income statement profit versus balance sheet position, retained earnings, and
  which NetSuite account types land on each report.
date: '2026-12-05'
tags:
  - Accounting
kind: course
course: accounting
featured: false
---
These are two of the most important financial statements in accounting. As a NetSuite developer, understanding them will help you understand how transactions ultimately affect a company's financial reports.

## 1. What is an Income Statement?

An Income Statement tells us whether a company made a profit or a loss over a particular period.

For example, imagine a company has the following financial activity during December:

| Particulars | Amount |
|---|---:|
| Sales Revenue | 2,00,000 |
| Cost of Goods Sold (COGS) | 80,000 |
| Rent Expense | 20,000 |
| Salary Expense | 30,000 |
| **Total Expenses** | **1,30,000** |
| **Net Profit** | **70,000** |

The basic formula is:

\text{Net Profit} = \text{Revenue} - \text{Expenses}

In this example:

2,00,000 - 1,30,000 = 70,000

The company made a profit of 70,000.

If expenses were greater than revenue, the company would have a net loss.

**Important:** Profit does not necessarily mean the company has that much cash in its bank account. A company can make sales on credit and recognize revenue before receiving payment.

## 2. What is a Balance Sheet?

A Balance Sheet tells us the financial position of a company at a particular point in time.

It shows three things:

1. Assets — What the company owns or controls.
2. Liabilities — What the company owes.
3. Equity — The owners' residual interest in the business.

Remember our fundamental accounting equation:

\boxed{\text{Assets} = \text{Liabilities} + \text{Equity}}

Let's look at an example.

**ABC Company — balance sheet as of 31 December**

### Assets

| Account | Amount |
| --- | ---: |
| Bank | 1,00,000 |
| Accounts receivable | 40,000 |
| Inventory | 30,000 |
| Equipment (net) | 90,000 |
| **Total assets** | **2,60,000** |

### Liabilities

| Account | Amount |
| --- | ---: |
| Accounts payable | 40,000 |
| Bank loan | 50,000 |
| **Total liabilities** | **90,000** |

### Equity

| Account | Amount |
| --- | ---: |
| Owner's capital | 1,00,000 |
| Retained earnings | 70,000 |
| **Total equity** | **1,70,000** |

**Total liabilities + equity: 2,60,000** — the balance sheet balances.

Notice:

2,60,000 = 90,000 + 1,70,000

The accounting equation is balanced.

## 3. The key difference between these statements

This is something you should remember very clearly.

<div class="statement-compare">
<article class="statement-card">
<h3>Income statement</h3>
<ul>
<li>Shows revenue and expenses</li>
<li>Calculates profit or loss</li>
<li>Covers a <strong>period</strong> of time</li>
<li>Example: 1 December to 31 December</li>
</ul>
</article>
<article class="statement-card">
<h3>Balance sheet</h3>
<ul>
<li>Shows assets, liabilities, and equity</li>
<li>Describes <strong>financial position</strong></li>
<li>Represents a <strong>particular date</strong></li>
<li>Example: as of 31 December</li>
</ul>
</article>
</div>

An easy way to remember:

- Income Statement: How did the company perform?
- Balance Sheet: What is the company's financial position?

## 4. How are these two statements connected?

This is an important concept.

Remember the 70,000 profit from our Income Statement?

That profit contributes to the company's equity through **Retained Earnings**.

Retained Earnings represent accumulated profits kept in the business, less distributions such as dividends.

For our example:

- Owner's Capital = 1,00,000
- Profit for December = 70,000
- Retained Earnings = 70,000 (assuming no opening retained earnings or dividends).

So the company's profit increases its equity.

| Report | Figure | What it means |
| --- | ---: | --- |
| Income statement | 70,000 | Net profit for December |
| → Retained earnings | 70,000 | Profit kept in the business |
| Balance sheet (equity) | 1,70,000 | Capital 1,00,000 + retained 70,000 |

This is why revenue and expense transactions eventually affect the balance sheet as well.

## 5. How does this work in NetSuite?

NetSuite provides standard financial reports, including:

- **Income Statement:** Reports income, expenses and net income for a selected period.
- **Balance Sheet:** Reports assets, liabilities and equity as of a selected date.
- **Trial Balance:** Lists account balances and helps verify debit-credit equality.

The account type in the Chart of Accounts determines where an account generally appears:

| NetSuite account type | Financial statement |
|---|---|
| Bank | Balance Sheet |
| Accounts Receivable | Balance Sheet |
| Inventory Asset | Balance Sheet |
| Accounts Payable | Balance Sheet |
| Sales | Income Statement |
| Cost of Goods Sold | Income Statement |
| Rent Expense | Income Statement |

For your SuiteScript work, this is useful when investigating why a transaction affects a particular report or why a GL account appears in one financial statement rather than another. 

---

## 6. Practice exercise

```exercise
{
  "title": "Lesson 5 quiz",
  "questions": [
    {
      "prompt": "A company wants to know how much profit it made between January and March. Which report should it use?",
      "choices": [
        "Balance sheet",
        "Income statement",
        "Trial balance"
      ],
      "answer": 1,
      "explanation": "The income statement covers revenue, expenses, and profit over a period."
    },
    {
      "prompt": "Where does accounts payable appear?",
      "choices": [
        "Income statement",
        "Balance sheet",
        "Both"
      ],
      "answer": 1,
      "explanation": "Accounts payable is a liability on the balance sheet."
    },
    {
      "prompt": "A company earns 1,00,000 in revenue and has 60,000 in expenses. What is its net profit?",
      "choices": [
        "1,60,000",
        "40,000",
        "60,000"
      ],
      "answer": 1,
      "explanation": "Net profit = revenue − expenses = 40,000."
    },
    {
      "prompt": "What happens to retained earnings when a company makes a profit, assuming no dividends?",
      "choices": [
        "They increase",
        "They decrease",
        "They remain unchanged"
      ],
      "answer": 0,
      "explanation": "Profit flows into retained earnings, increasing equity."
    }
  ]
}
```
