# Walkthrough - College Admission Portal

The **College Admission Portal** and website for **Apex University** is fully implemented and running locally on your system. 

The source files have been created in your directory:  
[college-admission-portal](file:///C:/Users/LENOVO/.gemini/antigravity/scratch/college-admission-portal)

## Dev Server Status

A background HTTP server has been started and is active. You can preview the application immediately in your web browser at:
👉 **[http://127.0.0.1:3000](http://127.0.0.1:3000)**

*(Note: If you need to restart it later, run `npx http-server -p 3000` or `npx.cmd http-server -p 3000` in the project directory).*

---

## 🛠️ Verification & Demo Walkthrough

Since browser automation is limited on Windows, we recommend manually verifying the system using the steps below. We have pre-seeded data in `localStorage` to make the dashboards fully populated for your review:

### Step 1: Explore the Landing Page
1. Open [http://127.0.0.1:3000](http://127.0.0.1:3000) in your web browser.
2. Toggle the **Dark/Light Mode** button (sun/moon icon in the header) to view the premium dark styling and glassmorphism cards.
3. Scroll through the page sections:
   - **Hero area** with floating portal preview badges.
   - **Course Explorer**: Enter "Computer" in the search box or click "Engineering" / "Management" tags to watch the instant animations.
   - **Timeline map** of admissions and **FAQ accordion items**.

### Step 2: Test Student Application Wizard
1. Click **Apply Online Now** or **Portal Login**.
2. Select **Sign Up** inside the modal to register a new candidate account, or log in with our demo student credentials:
   - **Email**: `student@apex.edu`
   - **Password**: `student`
3. Upon entering the student workspace, click **Start Application**.
4. Complete the 4-step wizard form:
   - *Personal Info* ➔ *Academic details* (e.g., qualifying scores) ➔ *Stream & Course major* ➔ *Document upload* (Drag-and-drop or select mock PDF/image files).
5. Click **Submit Application**. You will be redirected to the Student Dashboard showing the **Submitted** step in the status tracker.

### Step 3: Scrutinize & Approve via Registrar Admin
1. Click the header button **Demo: Switch Role** (which toggles login sessions for demonstration purposes) or log out and log back in as:
   - **Email**: `admin@apex.edu`
   - **Password**: `admin`
2. Explore the **Registrar Dashboard** metrics and dynamically drawn SVG charts showing applicant volume distribution.
3. Click **Review Submissions** on the left menu.
4. Locate your student record in the table. Click **View Dossier** to inspect academic entries and attachments.
5. Click **Verify Documents**. The status updates to *Verified*.
6. Open the dossier again and click **Approve Admission**. The status changes to *Approved*.

### Step 4: Make Fees Payment (Final Step)
1. Switch back to student view using **Demo: Switch Role** (or sign in as your student account).
2. The tracker updates to **Approved**. Click the green **Pay Enrollment Fee ($150)** action button.
3. Under the payment card panel, input cardholder name, `4111 2222 3333 4444` card number, expiry, and CVV.
4. Click **Authorize & Pay**. Watch the processing spinner authorize payment and load the success confirmation.
5. Return to the dashboard to see your status marked as **Enrolled**, indicating seat lock completion!

---

## Technical Details

- **index.html**: Combines public marketing content and modular portal workspaces. Controlled dynamically through layout selectors.
- **styles.css**: Pure CSS-variables driven framework. Styling includes customized scrollbars, blinking live indicators, blur filters, card layouts, table structures, and sliding dialog elements.
- **app.js**: Orchestrates reactive dashboard views, wizard form field checks, drag-drop file binding, localStorage serialization, and mock payment delay loops.
