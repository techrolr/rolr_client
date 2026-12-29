# ROLr End-to-End Test Process: Swipe to Active Engagement

A simple, friendly, and complete step-by-step testing guide for verifying the entire hiring lifecycle across the **three core roles**:
1. **Candidate (Job Seeker)**
2. **Employer (Company / Recruiter)**
3. **Platform Administrator (Rolr Admin)**

---

## 🎯 Test Objective
Validate that a candidate and an employer can connect via **Swipe**, complete an **AI Interview**, generate a **Bilateral Hire Offer**, pass **Admin Margin Audit & Approval**, e-sign **Bilateral Contracts**, and successfully activate an **Active Engagement**—while strictly enforcing **Rate Isolation** at every step.

```mermaid
sequenceDiagram
    autonumber
    actor Candidate as 👤 Candidate
    actor Employer as 🏢 Employer
    actor Admin as 🛡️ Rolr Admin

    Note over Candidate,Employer: Phase 1: Swipe & Match
    Candidate->>Candidate: Swipes Right on Job (/candidate/discover)
    Employer->>Employer: Reviews Applicant / Matches (/employer/applicants)

    Note over Candidate,Employer: Phase 2: AI Interview
    Employer->>Candidate: Sends AI Interview Invitation
    Candidate->>Candidate: Completes AI Interview (/candidate/interviews/session)
    Employer->>Employer: Reviews AI Score & Answers (/employer/interviews)

    Note over Employer,Admin: Phase 3: Bilateral Offer & Margin Audit
    Employer->>Employer: Opens HireModal -> Enters Bill Rate + Target Pay
    Employer->>Admin: Submits Offer (Status: pending_admin_approval)
    Admin->>Admin: Reviews Offer & Margin % in Drawer (/admin/offers)
    Admin->>Candidate: Approves Offer (Status: approved)

    Note over Candidate,Employer: Phase 4: Acceptance & Contract Signing
    Candidate->>Candidate: Reviews Protected Pay Rate & Clicks "Accept" (/candidate/offers)
    Candidate->>Candidate: E-Signs Contractor Agreement (Documenso)
    Employer->>Employer: E-Signs Client Services Agreement (Documenso)

    Note over Candidate,Admin: Phase 5: Active Engagement
    Candidate->>Candidate: Views Active Placement (/candidate/engagements)
    Employer->>Employer: Views Active Placement (/employer/engagements)
    Admin->>Admin: Oversees Placement & Billing (/admin/engagements)
```

---

## 📋 Pre-Test Setup & Test Accounts

Prepare three browser windows or profiles (e.g., standard window, incognito window, and a second browser) to keep sessions separate:

| Persona | Role | Default Route | Recommended Window |
| :--- | :--- | :--- | :--- |
| **Candidate** | `job_seeker` | `/candidate` | Window A (Normal) |
| **Employer** | `employer` | `/employer` | Window B (Incognito) |
| **Rolr Admin** | `admin` | `/admin` | Window C (Secondary Browser or Container) |

> 💡 **Quick Tip**: If starting fresh, ensure the Employer has at least one published job (e.g., created via `/employer/jobs` using the 1-click auto-populated role templates like *Account Manager* or *Admin Support*).

---

## 🚀 Step-by-Step E2E Test Execution

---

### Step 1: Candidate Discovers & Swipes Right
**Actor:** 👤 Candidate (Window A)

1. Log in as Candidate and navigate to **`/candidate/discover`**.
2. Look at the 3D swipe deck. Read the job card details (title, company, salary range, responsibilities).
3. **Action:** Click the **Heart / Swipe Right button** (or press the **Right Arrow** key).
4. **Expected Result:**
   - [ ] Card flies off to the right with a smooth animation.
   - [ ] Toast notification confirms: *"Application submitted successfully!"*
   - [ ] Navigate to **`/candidate/applications`**:
     - The job is listed with status badge **`Submitted`**.
     - Clicking **"Track Status"** opens `ApplicationTimeline` showing Step 1 checked.

---

### Step 2: Employer Reviews Applicant & Sends AI Interview
**Actor:** 🏢 Employer (Window B)

1. Log in as Employer and navigate to **`/employer/applicants`**.
2. Find the candidate who just applied.
3. Click on the applicant row to open the **Applicant Details Drawer**.
4. **Action:** Click **"Send AI Interview"** (or move status to Shortlisted).
5. **Expected Result:**
   - [ ] Application status updates to **`Interview Scheduled`** (or `Interview Sent`).
   - [ ] Candidate receives an interview invite session.

---

### Step 3: Candidate Takes the AI Interview
**Actor:** 👤 Candidate (Window A)

1. Navigate to **`/candidate/interviews`**.
2. Under upcoming interviews, locate the invitation and click **"Join Interview"**.
3. You are redirected to **`/candidate/interviews/session?session={sessionId}`**.
4. Complete the interactive interview:
   - Listen/read the conversational prompt from the AI recruiter.
   - Submit responses either by clicking **Microphone** (voice answer with live waveform) or typing into the **Text Response** box.
5. Click **"Submit & Complete Interview"**.
6. **Expected Result:**
   - [ ] Completion screen appears: *"Interview Completed Successfully 🎉"*.
   - [ ] Status updates to **`Interview Completed`**.

---

### Step 4: Employer Reviews AI Results & Creates Hire Offer
**Actor:** 🏢 Employer (Window B)

1. Navigate to **`/employer/interviews`**.
2. Locate the candidate under completed interviews.
3. Click **"View Results"** to inspect AI score (0-100%), audio answer playback, and question breakdown.
4. **Action:** Click the **"Select for Hire"** (or **"Create Hire Offer"**) button.
5. The **`HireModal`** appears. Fill in the required fields:
   - **Role Title:** e.g., *"Junior Website Manager"*
   - **Start Date:** Today or upcoming date
   - **Duration:** e.g., *"6 months"*
   - **Employer Billing Rate:** Enter `6000` (displays `$ USD 6,000 / month`)
   - **Target Candidate Pay:** Enter `4500` (displays `$ USD 4,500 / month`)
   - **Currency:** `USD`
   - **Billing Cycle:** `Monthly`
   - **Scope & Terms:** Enter brief scope summary (e.g., *"Manage website updates, coordinate content assets, and handle regular CMS maintenance."*)
6. Click **"Send Offer for Rolr Approval"**.
7. **Expected Result:**
   - [ ] Success toast: *"Offer created and submitted for Rolr review"*.
   - [ ] Application status updates to **`Pending Rolr Review`** (`pending_admin_approval`).
   - [ ] **Rate Isolation Check:** Employer ONLY sees their proposed billing rate (`$6,000/mo`).

---

### Step 5: Rolr Admin Audits Margin & Approves Offer
**Actor:** 🛡️ Rolr Admin (Window C)

1. Log in via **`/admin/login`** and navigate to **`/admin/offers`**.
2. The newly submitted offer appears in the table with status badge **`Pending Approval`**.
3. Click the offer row to open the **`OfferDetailDrawer`**.
4. **Bilateral Rate Audit Inspection:**
   - **Employer Billing Rate:** Shows `$6,000.00 / month`
   - **Candidate Payout Rate:** Shows `$4,500.00 / month`
   - **Calculated Rolr Gross Margin:** Shows `$1,500.00 / month` (Gross Margin: **25.0%**)
   - Verify that contractor and employer details are correctly linked.
5. **Action:** Click **"Approve Offer"**.
6. **Expected Result:**
   - [ ] Success toast: *"Offer approved successfully"*.
   - [ ] Offer status badge in admin changes to **`Approved`**.
   - [ ] The offer is now officially released to the candidate.

*(Optional negative test: Clicking "Reject Offer" opens a prompt requiring a reason and reverts status to Shortlisted).*

---

### Step 6: Candidate Receives & Accepts the Bilateral Offer
**Actor:** 👤 Candidate (Window A)

1. Navigate to **`/candidate/offers`** (or refresh `/candidate/applications`).
2. An **`OfferCard`** is displayed under the **"Action Required"** tab.
3. **CRITICAL RATE ISOLATION CHECK:**
   - [ ] Candidate sees **Payout Rate:** `$4,500 / monthly`.
   - [ ] Candidate **NEVER** sees the Employer Billing Rate ($6,000).
   - [ ] Candidate **NEVER** sees the Rolr Gross Margin ($1,500 / 25%).
   - [ ] Contracting entity is clearly displayed as **Rolr Inc.**.
4. **Action:** Click the green **"Accept Offer"** button.
5. Confirmation dialog opens detailing terms -> Click **"Confirm & Accept"**.
6. **Expected Result:**
   - [ ] Toast: *"Offer accepted! Generating bilateral agreements..."*.
   - [ ] Status updates to **`Accepted`** / **`Contracts Out`**.
   - [ ] A **"Sign Agreement"** button appears linking to the Documenso e-sign portal.

---

### Step 7: Bilateral Contract E-Signing
**Actors:** 👤 Candidate & 🏢 Employer

1. **Candidate Signing:**
   - In `/candidate/offers`, click **"Sign Contractor Agreement"**.
   - Complete the electronic signature on the Contractor Agreement (Rolr <-> Candidate).
2. **Employer Signing:**
   - In `/employer/interviews` or `/employer/engagements`, click **"Sign Client Services Agreement"**.
   - Complete the electronic signature on the Client Agreement (Rolr <-> Employer).
3. **Webhook / State Update:**
   - Both bilateral agreements are marked signed.
   - Status transitions to **`Active Engagement`** (Application status: `Hired`).

---

### Step 8: Verify Active Engagement Across All 3 Portals
Verify the final active placement state in all three portals simultaneously:

#### 1. Candidate Portal (`/candidate/engagements`)
- [ ] Active placement card is displayed with role, start date, and duration.
- [ ] Shows Candidate Payout Rate: `$4,500 / monthly`.
- [ ] Status badge shows **`Active`** (green).
- [ ] "Download Signed Contractor Agreement" link is accessible.
- [ ] Zero leakage of employer billing rate.

#### 2. Employer Portal (`/employer/engagements`)
- [ ] Active placement card is displayed with contractor name and role.
- [ ] Shows Employer Billing Rate: `$6,000 / monthly`.
- [ ] Status badge shows **`Active`** (green).
- [ ] "Download Signed Client Agreement" link is accessible.
- [ ] Zero leakage of candidate payout rate.

#### 3. Admin Portal (`/admin/engagements`)
- [ ] Engagement is listed with both Candidate and Employer names.
- [ ] Admin sees both rates: Billing Rate `$6,000`, Payout Rate `$4,500`, and Rolr Margin `$1,500`.
- [ ] Admin has early termination governance button ("Terminate Placement" with mandatory reason prompt).

---

## 🔒 Rate Isolation Verification Matrix

Use this scorecard during every release or QA pass:

| Verification Point | Candidate Portal | Employer Portal | Admin Portal | Pass / Fail |
| :--- | :---: | :---: | :---: | :---: |
| **Employer Billing Rate ($6,000)** | ❌ HIDDEN | ✅ VISIBLE | ✅ VISIBLE | [ ] |
| **Candidate Payout Rate ($4,500)** | ✅ VISIBLE | ❌ HIDDEN | ✅ VISIBLE | [ ] |
| **Rolr Gross Margin ($1,500 / 25%)** | ❌ HIDDEN | ❌ HIDDEN | ✅ VISIBLE | [ ] |
| **Contracting Legal Entity** | Rolr Inc. | Rolr Inc. | Rolr Inc. | [ ] |
| **Agreement Download** | Contractor Agreement | Client Services Agreement | Both Agreements | [ ] |

---

## 🛠️ Quick Troubleshooting Guide

| Issue / Symptom | Probable Cause | Quick Resolution |
| :--- | :--- | :--- |
| **Candidate does not see any jobs in `/candidate/discover`** | No active jobs published by employer or already swiped. | Create a new job in `/employer/jobs` using an auto-populated role template. |
| **Offer does not appear in `/admin/offers`** | Offer creation was not submitted or failed client validation. | Verify required fields in `HireModal` (dates, rates > 0, currency, duration). |
| **Candidate does not see offer in `/candidate/offers`** | Admin has not approved the offer yet. | Check `/admin/offers` and ensure status is moved from `pending_admin_approval` to `approved`. |
| **Currency formatting looks distorted** | Missing currency symbol or stale CSS cache. | Both `HireModal` and `OfferCard` use standard ISO currency codes (`USD`, `CAD`, `NGN`, `GBP`, `EUR`). |
