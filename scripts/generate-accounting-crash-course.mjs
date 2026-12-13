import fs from "fs";
import path from "path";
import matter from "gray-matter";

const agentTools =
  "C:/Users/krish/.cursor/projects/e-Krishanu-code-projects-Krishanu-Vlogs/agent-tools";
const postsDir = path.join(process.cwd(), "content", "posts");

function cleanBody(raw, start) {
  const idx = raw.indexOf(start);
  let body = idx >= 0 ? raw.slice(idx) : raw;
  body = body.replace(/^# [^\n]+\n+/m, "");
  body = body.replace(/\{@body[\s\S]*?(?=\n## |\n\*\*Next lesson|\n\*\*What comes next|\nOnce you|\n---\n\n\*\*Next|$)/g, "");
  body = body.replace(/\{@body[\s\S]*$/g, "");
  body = body.replace(/\n\*\*Next lesson[\s\S]*$/i, "");
  body = body.replace(/\n\*\*What comes next\?[\s\S]*$/i, "");
  body = body.replace(/\nIf you want, I can:[\s\S]*$/i, "");
  body = body.replace(/\nOnce you've completed this[\s\S]*$/i, "");
  body = body.replace(/₹/g, "");
  body = body.replace(/\\\[/g, "").replace(/\\\]/g, "");
  body = body.replace(
    /^\\boxed\{([^}]+)\}$/gm,
    (_, inner) =>
      inner
        .replace(/\\text\{([^}]+)\}/g, "$1")
        .replace(/\s*-\s*/g, " − ")
        .trim(),
  );
  body = body.replace(
    /^\\text\{([^}]+)\}\s*=\s*\\text\{([^}]+)\}\s*-\s*\\text\{([^}]+)\}$/gm,
    "$1 = $2 − $3",
  );
  body = body.replace(/^\\text\{([^}]+)\}\s*=\s*\\text\{([^}]+)\}$/gm, "$1 = $2");
  body = body.replace(/\n{3,}/g, "\n\n");
  return body.trim();
}

function exerciseBlock(exercise) {
  return `\n\n\`\`\`exercise\n${JSON.stringify(exercise, null, 2)}\n\`\`\`\n`;
}

function frontmatter(meta, body) {
  return matter.stringify(body, meta);
}

const lessons = [
  {
    slug: "accounting-lesson-01-understanding-accounting",
    title: "Lesson 1: Understanding accounting",
    description:
      "What accounting records, why businesses need it, and how assets, liabilities, and equity satisfy the accounting equation—plus how that maps to a NetSuite chart of accounts.",
    date: "2026-12-01",
    featured: true,
    source: "lesson-1.md",
    start: "## 1. What exactly is accounting?",
    exercise: {
      title: "Lesson 1 knowledge check",
      questions: [
        {
          prompt: "The 10,00,000 invested by the owner is classified as:",
          choices: ["Asset", "Liability", "Equity", "Expense"],
          answer: 2,
          explanation: "The owner's investment is equity—the owner's claim in the business. Cash received is the asset.",
        },
        {
          prompt: "The 5,00,000 bank loan is classified as:",
          choices: ["Revenue", "Liability", "Equity", "Expense"],
          answer: 1,
          explanation: "The company must repay the bank, so loan payable is a liability.",
        },
        {
          prompt: "Laptops purchased for 2,00,000 are classified as:",
          choices: ["Fixed asset", "Revenue", "Liability", "Accounts receivable"],
          answer: 0,
          explanation: "Equipment used over multiple periods is generally a fixed asset.",
        },
        {
          prompt: "Inventory purchased on credit increases which two account categories?",
          choices: [
            "Assets and liabilities",
            "Assets and equity",
            "Expenses and revenue",
            "Liabilities and equity",
          ],
          answer: 0,
          explanation: "Inventory is an asset; the unpaid vendor bill increases accounts payable, a liability.",
        },
      ],
    },
  },
  {
    slug: "accounting-lesson-02-double-entry",
    title: "Lesson 2: Double-entry accounting",
    description:
      "Every transaction hits at least two accounts, debits must equal credits, and the DEAD / CLIC rules that govern normal balances.",
    date: "2026-12-02",
    source: "lesson-2.md",
    start: "## 2. What is double-entry accounting?",
    exercise: {
      title: "Lesson 2 assessment",
      questions: [
        {
          prompt:
            "A company receives 1,00,000 from a customer against an outstanding invoice. What is the correct entry?",
          choices: [
            "Debit bank; credit accounts receivable",
            "Debit accounts receivable; credit bank",
            "Debit revenue; credit bank",
            "Debit bank; credit revenue",
          ],
          answer: 0,
          explanation:
            "Cash increases (debit) and accounts receivable decreases (credit). Revenue was already recorded on the invoice.",
        },
        {
          prompt: "A company receives a bank loan of 3,00,000. Which account is credited?",
          choices: ["Bank", "Expense", "Loan payable", "Accounts receivable"],
          answer: 2,
          explanation: "Loan payable is a liability; liabilities increase with a credit. Bank is debited for the cash received.",
        },
        {
          prompt: "A company pays 20,000 in office rent from its bank account. What is the correct entry?",
          choices: [
            "Debit bank; credit rent expense",
            "Debit rent expense; credit bank",
            "Debit accounts payable; credit revenue",
            "Debit equipment; credit bank",
          ],
          answer: 1,
          explanation: "Rent expense increases with a debit; bank decreases with a credit.",
        },
      ],
    },
  },
  {
    slug: "accounting-lesson-03-journal-entries-and-ledger",
    title: "Lesson 3: Journal entries and the general ledger",
    description:
      "How journal entries are posted into account ledgers, how balances build, and where NetSuite surfaces GL impact on transactions.",
    date: "2026-12-03",
    source: "lesson-3.md",
    start: "# Lesson 3: Journal Entries and General Ledger",
    exercise: {
      title: "Lesson 3 quiz",
      questions: [
        {
          prompt: "A company pays 10,000 for electricity from its bank account. Which account is debited?",
          choices: ["Bank", "Electricity expense", "Accounts payable"],
          answer: 1,
          explanation: "Expense increases with a debit; bank decreases with a credit.",
        },
        {
          prompt: "What is the main purpose of the general ledger?",
          choices: [
            "To create customer invoices",
            "To organize all transactions account-wise",
            "To store customer contact details",
          ],
          answer: 1,
          explanation: "The GL is the running history and balance of each account.",
        },
        {
          prompt: "A company receives a vendor bill for 25,000 for office supplies. Which entry is generally correct?",
          choices: [
            "Debit accounts payable; credit expense",
            "Debit expense; credit accounts payable",
            "Debit bank; credit revenue",
          ],
          answer: 1,
          explanation: "Expense increases (debit); the amount owed to the vendor increases (credit).",
        },
      ],
    },
  },
  {
    slug: "accounting-lesson-04-trial-balance-and-cycle",
    title: "Lesson 4: Trial balance and the accounting cycle",
    description:
      "Using a trial balance to prove debits equal credits, and how source documents flow through journals into financial statements.",
    date: "2026-12-04",
    source: "lesson-4-trial.md",
    start: "# Lesson 4: Trial Balance and the Accounting Cycle",
    exercise: {
      title: "Lesson 4 quiz",
      questions: [
        {
          prompt: "What is the primary purpose of a trial balance?",
          choices: [
            "To calculate net profit",
            "To check whether total debits equal total credits",
            "To pay vendors",
          ],
          answer: 1,
          explanation: "A trial balance lists account balances and checks mathematical equality.",
        },
        {
          prompt: "A balanced trial balance guarantees that:",
          choices: [
            "Every transaction was recorded to the correct accounts",
            "Total debits equal total credits",
            "The company is profitable",
          ],
          answer: 1,
          explanation: "Wrong accounts can still balance if offsetting amounts are correct.",
        },
        {
          prompt: "After journal entries are created, they are typically:",
          choices: [
            "Posted to the general ledger",
            "Sent directly to customers",
            "Deleted after one day",
          ],
          answer: 0,
          explanation: "Posting updates each account's running balance in the GL.",
        },
        {
          prompt: "Financial statements are generally prepared:",
          choices: [
            "Before any transactions occur",
            "After the trial balance is reviewed",
            "Only at company formation",
          ],
          answer: 1,
          explanation: "Statements summarize GL balances after the books are updated.",
        },
      ],
    },
  },
  {
    slug: "accounting-lesson-05-balance-sheet-and-income-statement",
    title: "Lesson 5: Balance sheet and income statement",
    description:
      "Income statement profit versus balance sheet position, retained earnings, and which NetSuite account types land on each report.",
    date: "2026-12-05",
    source: "lesson-5-balance.md",
    start: "# Lesson 5: Balance Sheet and Income Statement",
    exercise: {
      title: "Lesson 5 quiz",
      questions: [
        {
          prompt: "A company wants to know how much profit it made between January and March. Which report should it use?",
          choices: ["Balance sheet", "Income statement", "Trial balance"],
          answer: 1,
          explanation: "The income statement covers revenue, expenses, and profit over a period.",
        },
        {
          prompt: "Where does accounts payable appear?",
          choices: ["Income statement", "Balance sheet", "Both"],
          answer: 1,
          explanation: "Accounts payable is a liability on the balance sheet.",
        },
        {
          prompt: "A company earns 1,00,000 in revenue and has 60,000 in expenses. What is its net profit?",
          choices: ["1,60,000", "40,000", "60,000"],
          answer: 1,
          explanation: "Net profit = revenue − expenses = 40,000.",
        },
        {
          prompt:
            "What happens to retained earnings when a company makes a profit, assuming no dividends?",
          choices: ["They increase", "They decrease", "They remain unchanged"],
          answer: 0,
          explanation: "Profit flows into retained earnings, increasing equity.",
        },
      ],
    },
  },
  {
    slug: "accounting-lesson-06-cash-vs-accrual",
    title: "Lesson 6: Cash versus accrual accounting",
    description:
      "When revenue and expenses are recognized, the matching principle, and why invoices and payments are separate in NetSuite.",
    date: "2026-12-06",
    source: "lesson-5.md",
    start: "# Lesson 6: Cash Accounting vs Accrual Accounting",
    exercise: {
      title: "Lesson 6 quiz",
      questions: [
        {
          prompt:
            "A company invoices a customer 80,000 in December; the customer pays in January. Under accrual accounting, when is revenue recorded?",
          choices: ["December", "January", "Both months"],
          answer: 0,
          explanation: "Revenue is recognized when earned, not when cash is received.",
        },
        {
          prompt:
            "A company receives a vendor bill for 30,000 in December and pays in January. When is the expense recorded?",
          choices: ["December", "January", "Only at year-end"],
          answer: 0,
          explanation: "Under accrual, the expense is recorded when incurred.",
        },
        {
          prompt: "A company receives 50,000 from a customer against an already-recorded invoice. What happens?",
          choices: [
            "Revenue increases again",
            "Bank increases and accounts receivable decreases",
            "Expenses increase",
          ],
          answer: 1,
          explanation: "Payment settles the receivable; revenue was recognized on the invoice.",
        },
        {
          prompt: "A vendor bill is 1,00,000. The company pays 60,000. What is the remaining accounts payable?",
          choices: ["1,00,000", "60,000", "40,000"],
          answer: 2,
          explanation: "1,00,000 bill minus 60,000 payment leaves 40,000 outstanding.",
        },
      ],
    },
  },
];

const laterLessons = [
  {
    slug: "accounting-lesson-07-accounts-receivable-and-payable",
    title: "Lesson 7: Accounts receivable and accounts payable",
    description:
      "Customer invoices and payments, vendor bills and payments, partial settlements, and the GL lines you should expect in NetSuite.",
    date: "2026-12-07",
    body: `Lesson 7 tracks money customers owe you and money you owe vendors. In NetSuite these are the order-to-cash and procure-to-pay building blocks.

## Accounts receivable (AR)

**Accounts receivable** is the asset for money customers owe after you have earned revenue. Under accrual accounting you recognize revenue when the invoice posts—not when cash arrives.

A customer invoice for 80,000 of services:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Accounts receivable | 80,000 | — |
| Service revenue | — | 80,000 |

When the customer pays:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Bank | 80,000 | — |
| Accounts receivable | — | 80,000 |

Revenue is not recorded again on payment. The payment clears the receivable.

In NetSuite, an invoice creates GL impact when it is posted. A customer payment applies to the open receivable and updates bank and AR accounts. As a developer, inspect **GL Impact** on both transaction types rather than assuming a sales order already recognized revenue.

## Accounts payable (AP)

**Accounts payable** is the liability for amounts you owe vendors after expense or inventory is recorded.

A vendor bill for 1,00,000 of inventory:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Inventory asset | 1,00,000 | — |
| Accounts payable | — | 1,00,000 |

A payment of 60,000:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Accounts payable | 60,000 | — |
| Bank | — | 60,000 |

After payment, expense or inventory stays at 1,00,000; accounts payable shows 40,000 outstanding until the remainder is paid.

## Partial payments and applications

Partial customer or vendor payments are normal. The bill or invoice balance should decrease by the applied amount while the open portion remains on AR or AP.

Watch for:

- Payments applied to the wrong transaction.
- Write-offs or credit memos that adjust AR without new revenue.
- Vendor bills booked to the wrong expense or asset account—GL impact will still balance, but statements will be wrong.

## NetSuite touchpoints

| Process | Typical transactions | GL impact moment |
| --- | --- | --- |
| O2C | Invoice, customer payment, credit memo | Usually when invoice/credit posts; payment clears AR |
| P2P | Vendor bill, vendor payment | When bill posts; payment clears AP |

SuiteScript often works with \`record.Type.INVOICE\`, \`record.Type.CUSTOMER_PAYMENT\`, \`record.Type.VENDOR_BILL\`, and \`record.Type.VENDOR_PAYMENT\`. Searches on transaction accounting lines show the debit and credit accounts NetSuite posted.`,
    exercise: {
      title: "Lesson 7 quiz",
      questions: [
        {
          prompt: "When is service revenue generally recognized under accrual accounting?",
          choices: ["When the invoice is posted", "When cash is received", "When the sales order is created"],
          answer: 0,
          explanation: "Revenue is earned when billed, not when the sales order is entered.",
        },
        {
          prompt: "A customer payment against an existing invoice primarily affects:",
          choices: ["Bank and accounts receivable", "Revenue and bank", "Expense and accounts payable"],
          answer: 0,
          explanation: "Cash increases; the receivable decreases.",
        },
        {
          prompt: "A vendor bill for inventory increases:",
          choices: ["Inventory and accounts payable", "Bank and revenue", "Equity only"],
          answer: 0,
          explanation: "Inventory (asset) up; AP (liability) up.",
        },
      ],
    },
  },
  {
    slug: "accounting-lesson-08-inventory-and-cogs",
    title: "Lesson 8: Inventory and cost of goods sold",
    description:
      "How purchased inventory moves from balance sheet to income statement when goods are sold, and why fulfillment matters in NetSuite.",
    date: "2026-12-08",
    body: `Inventory sits on the balance sheet until you sell or consume it. **Cost of goods sold (COGS)** is the expense that records that transfer when revenue is recognized on a sale.

## Buying inventory

Purchase inventory for 50,000 on credit:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Inventory asset | 50,000 | — |
| Accounts payable | — | 50,000 |

Inventory is an asset until used or sold.

## Selling inventory

Sell goods for 90,000 on credit (revenue side):

| Account | Debit | Credit |
| --- | ---: | ---: |
| Accounts receivable | 90,000 | — |
| Sales revenue | — | 90,000 |

Record the cost of the items sold. If the items cost 50,000:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Cost of goods sold | 50,000 | — |
| Inventory asset | — | 50,000 |

Gross profit on this sale is 40,000 (90,000 revenue − 50,000 COGS). COGS does not always equal the latest purchase price; companies use costing methods (average, FIFO, etc.) configured in the ERP.

## NetSuite notes

- **Inventory Asset** and **COGS** accounts are common in item accounting.
- Item fulfillments often drive inventory relief; revenue may post on invoice or fulfillment depending on setup.
- Scripts that change item cost or quantity should be tested for GL impact on both inventory and COGS.

Mis-posting COGS shows up as margins that look too good or too thin even when bank balances are fine.`,
    exercise: {
      title: "Lesson 8 quiz",
      questions: [
        {
          prompt: "When inventory is sold, which pair of accounts is affected on the cost side?",
          choices: ["COGS and inventory asset", "Sales revenue and bank", "Accounts payable and equity"],
          answer: 0,
          explanation: "COGS (expense) increases; inventory (asset) decreases.",
        },
        {
          prompt: "Unsold inventory appears on:",
          choices: ["Income statement only", "Balance sheet as an asset", "Retained earnings only"],
          answer: 1,
          explanation: "Inventory is a current asset until sold or written off.",
        },
        {
          prompt: "Gross profit equals:",
          choices: ["Revenue − COGS", "Cash − inventory", "Assets − liabilities"],
          answer: 0,
          explanation: "Gross profit is revenue minus the cost of what was sold.",
        },
      ],
    },
  },
  {
    slug: "accounting-lesson-09-fixed-assets-and-depreciation",
    title: "Lesson 9: Fixed assets and depreciation",
    description:
      "Capitalizing equipment versus expensing it, and spreading cost over useful life with depreciation entries.",
    date: "2026-12-09",
    body: `Large purchases that benefit many periods are **capitalized** as fixed assets rather than expensed immediately.

## Capitalize versus expense

Buy laptops for 2,00,000 cash:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Computer equipment (fixed asset) | 2,00,000 | — |
| Bank | — | 2,00,000 |

The full amount does not hit the income statement at once.

## Depreciation

**Depreciation** allocates cost over the asset's useful life. Suppose straight-line depreciation is 40,000 per year:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Depreciation expense | 40,000 | — |
| Accumulated depreciation | — | 40,000 |

Accumulated depreciation is a contra-asset on the balance sheet; net book value = cost − accumulated depreciation.

## NetSuite

Fixed asset modules (when licensed) track asset records, depreciation schedules, and journal entries. Even without the module, journal entries or custom workflows may post depreciation. Account types **Fixed Asset** and **Deferred Expense** belong on the balance sheet; **Depreciation Expense** on the income statement.

Capitalization policies matter: a 5,000 monitor might be expensed immediately while a 2,00,000 server fleet is capitalized—policies vary by company.`,
    exercise: {
      title: "Lesson 9 quiz",
      questions: [
        {
          prompt: "Purchasing equipment for cash initially increases:",
          choices: ["Fixed asset and decreases bank", "Revenue and bank", "COGS and accounts payable"],
          answer: 0,
          explanation: "One asset (equipment) rises; another (bank) falls.",
        },
        {
          prompt: "Depreciation expense recognition:",
          choices: [
            "Spreads asset cost over useful life",
            "Records cash paid to vendors",
            "Increases inventory",
          ],
          answer: 0,
          explanation: "Depreciation matches expense to periods benefited.",
        },
        {
          prompt: "Accumulated depreciation is shown as:",
          choices: ["A contra-asset", "Revenue", "Accounts payable"],
          answer: 0,
          explanation: "It reduces net fixed assets on the balance sheet.",
        },
      ],
    },
  },
  {
    slug: "accounting-lesson-10-bank-reconciliation-and-tax",
    title: "Lesson 10: Bank reconciliation and tax payable",
    description:
      "Matching bank statements to the ledger, timing differences, and where tax liabilities sit before settlement.",
    date: "2026-12-10",
    body: `The bank account on your balance sheet rarely equals the bank statement balance on any given day. **Bank reconciliation** explains the difference.

## Why balances differ

Common reconciling items:

- Checks written but not yet cleared.
- Deposits in transit.
- Bank fees recorded by the bank but not yet in the books.
- Interest income posted by the bank.

Your GL bank balance plus or minus these items should agree with the statement.

## Reconciliation flow

1. Start from the bank statement ending balance.
2. Add deposits in transit.
3. Subtract outstanding checks.
4. Adjust for bank-only items (fees, interest) with journal entries if needed.
5. Compare to the GL bank balance after adjustments.

In NetSuite, the Bank Reconciliation page marks cleared transactions and records adjustments. Unreconciled lines often explain script timing issues—payments posted in the ledger on the last day of the month but clearing two days later.

## Tax payable

Sales tax or VAT you collect from customers is usually a **liability** until remitted to the authority. Expense-side taxes may be recoverable or embedded in expense depending on jurisdiction.

Example: collect 18,000 tax on an invoice (simplified):

| Account | Debit | Credit |
| --- | ---: | ---: |
| Accounts receivable | 1,18,000 | — |
| Sales revenue | — | 1,00,000 |
| Tax payable | — | 18,000 |

Paying the authority debits tax payable and credits bank. Tax configuration in NetSuite drives which accounts receive these lines—verify on GL Impact when deploying to a new subsidiary.`,
    exercise: {
      title: "Lesson 10 quiz",
      questions: [
        {
          prompt: "Outstanding checks in a bank reconciliation are:",
          choices: [
            "Subtracted from the bank statement balance",
            "Added to revenue",
            "Ignored",
          ],
          answer: 0,
          explanation: "The bank has not yet reduced balance for checks still in transit.",
        },
        {
          prompt: "A deposit in transit is:",
          choices: ["Added to the bank statement balance", "Recorded as COGS", "Equity"],
          answer: 0,
          explanation: "Cash is in the books but not yet on the bank statement.",
        },
        {
          prompt: "Sales tax collected from customers is generally:",
          choices: ["A liability until remitted", "Revenue immediately", "An expense"],
          answer: 0,
          explanation: "You owe the tax authority until paid.",
        },
      ],
    },
  },
  {
    slug: "accounting-lesson-11-adjusting-entries",
    title: "Lesson 11: Adjusting entries",
    description:
      "Accrued expenses, prepaid amounts, and other period-end adjustments that keep accrual statements accurate.",
    date: "2026-12-11",
    body: `Before closing a period, accountants post **adjusting entries** so revenue and expenses belong to the right period.

## Accrued expenses

Salaries of 30,000 earned in December but paid in January:

December accrual:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Salary expense | 30,000 | — |
| Salaries payable | — | 30,000 |

January payment clears salaries payable and bank.

## Prepaid expenses

Pay 12,000 in December for insurance covering January–December next year. In December, capitalize prepaid:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Prepaid insurance | 12,000 | — |
| Bank | — | 12,000 |

Each month, recognize 1,000 expense:

| Account | Debit | Credit |
| --- | ---: | ---: |
| Insurance expense | 1,000 | — |
| Prepaid insurance | — | 1,000 |

## Why this matters in NetSuite

Period-end journals and amortization schedules automate many adjustments. If scripts create transactions dated in a closed period, NetSuite may block them or require override permissions. Understanding adjusting logic helps you explain why a deployment must respect **accounting periods** and period locks.

Adjusting entries do not always involve cash—they align the accrual income statement and balance sheet before the trial balance is used for statements.`,
    exercise: {
      title: "Lesson 11 quiz",
      questions: [
        {
          prompt: "An accrued salary entry at period-end typically debits:",
          choices: ["Salary expense", "Bank", "Revenue"],
          answer: 0,
          explanation: "Expense belongs to the period worked; credit is a liability.",
        },
        {
          prompt: "A prepaid expense is initially recorded as:",
          choices: ["An asset", "Revenue", "Accounts payable"],
          answer: 0,
          explanation: "Prepaid is future benefit; expensed over time.",
        },
        {
          prompt: "Adjusting entries are made:",
          choices: [
            "To align accrual balances before statements",
            "Only when cash moves",
            "Only at company setup",
          ],
          answer: 0,
          explanation: "They correct timing without necessarily moving cash.",
        },
      ],
    },
  },
  {
    slug: "accounting-lesson-12-period-closing",
    title: "Lesson 12: Period closing and what comes next",
    description:
      "The accounting cycle endgame, locking periods in NetSuite, and how this crash course connects to deeper NetSuite accounting work.",
    date: "2026-12-12",
    body: `Closing ties the crash course together: transactions → journal → ledger → trial balance → statements → adjustments → close.

## The full cycle (review)

1. Record source transactions (invoices, bills, payments, journals).
2. Post to the general ledger.
3. Prepare a trial balance and investigate differences.
4. Post adjusting entries (accruals, prepaids, depreciation).
5. Prepare the income statement and balance sheet.
6. Close temporary accounts into retained earnings (often via system journals in the ERP).
7. Lock the accounting period.

Temporary accounts—revenue and expense—reset for the next period. Balance sheet accounts carry forward.

## NetSuite period close

In NetSuite you work with **accounting periods** at subsidiary level:

- Open periods accept new transactions.
- Closed periods block posting unless a user has override rights.
- SuiteScript should check \`accountingperiod\` status when dating transactions programmatically.

Reports respect period and subsidiary filters. GL impact you studied in earlier lessons is what feeds these reports once periods close.

## Where to go next

You now have the vocabulary for NetSuite accounting conversations:

- Chart of accounts and account types
- Debit/credit and GL impact
- AR/AP, inventory, COGS, fixed assets
- Accrual timing, adjustments, reconciliation, tax liabilities

The natural follow-on from this crash course is NetSuite-specific process depth: procure-to-pay, order-to-cash, record-to-report, intercompany, and revenue recognition rules. The technical course on this site covers SuiteScript user events; combine that with these accounting ideas when you debug why a script's transaction posts unexpected GL lines.

Keep using the exercise blocks in each lesson until choosing debit and credit accounts feels automatic—that skill pays off every time you read a transaction's accounting lines in NetSuite.`,
    exercise: {
      title: "Lesson 12 quiz",
      questions: [
        {
          prompt: "Revenue and expense accounts after year-end close:",
          choices: [
            "Are reset while balance sheet accounts carry forward",
            "All accounts are deleted",
            "Only bank accounts reset",
          ],
          answer: 0,
          explanation: "Temporary accounts close into equity; permanent accounts continue.",
        },
        {
          prompt: "A closed accounting period in NetSuite generally:",
          choices: [
            "Blocks new postings unless override allows",
            "Deletes all transactions",
            "Opens bank feeds automatically",
          ],
          answer: 0,
          explanation: "Period locks protect finalized balances.",
        },
        {
          prompt: "The trial balance is most useful:",
          choices: [
            "Before preparing financial statements",
            "Before any journal is posted",
            "Only for tax filing",
          ],
          answer: 0,
          explanation: "It verifies balances after posting and adjustments.",
        },
      ],
    },
  },
];

const archiveSlugs = ["accounting-equation", "debits-and-credits", "accrual-and-cash-basis"];

for (const lesson of lessons) {
  const raw = fs.readFileSync(path.join(agentTools, lesson.source), "utf8");
  let body = cleanBody(raw, lesson.start);
  if (lesson.slug.includes("lesson-02")) {
    body = body.replace(/^[\s\S]*?(?=## 2\. What is double-entry)/, "");
  }
  body = body.replace(/^# Lesson \d+:[^\n]+\n+/m, "");
  if (lesson.exercise) body += exerciseBlock(lesson.exercise);
  const file = frontmatter(
    {
      title: lesson.title,
      description: lesson.description,
      date: lesson.date,
      tags: ["Accounting"],
      kind: "course",
      course: "accounting",
      featured: lesson.featured === true,
    },
    body,
  );
  fs.writeFileSync(path.join(postsDir, `${lesson.slug}.md`), file);
  console.log("wrote", lesson.slug);
}

for (const lesson of laterLessons) {
  let body = lesson.body;
  if (lesson.exercise) body += exerciseBlock(lesson.exercise);
  const file = frontmatter(
    {
      title: lesson.title,
      description: lesson.description,
      date: lesson.date,
      tags: ["Accounting"],
      kind: "course",
      course: "accounting",
    },
    body,
  );
  fs.writeFileSync(path.join(postsDir, `${lesson.slug}.md`), file);
  console.log("wrote", lesson.slug);
}

for (const slug of archiveSlugs) {
  const filePath = path.join(postsDir, `${slug}.md`);
  if (!fs.existsSync(filePath)) continue;
  const parsed = matter(fs.readFileSync(filePath, "utf8"));
  parsed.data.draft = true;
  parsed.data.kind = "post";
  fs.writeFileSync(filePath, matter.stringify(parsed.content, parsed.data));
  console.log("archived", slug);
}

console.log("done");