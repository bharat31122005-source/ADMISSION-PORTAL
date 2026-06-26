# College Admission Portal Test Plan

## Checklist
- [x] Open http://127.0.0.1:3000 and capture landing page screenshot (FAILED: local chrome mode is only supported on Linux)
- [ ] Scroll down and review landing page elements
- [ ] Click 'Portal Login'
- [ ] Authenticate as student (student@apex.edu / student)
- [ ] Capture Student Dashboard screenshot
- [ ] Start Application
- [ ] Fill Step 1 (Personal Details) and click 'Next Step'
- [ ] Fill Step 2 (Academic Record) and click 'Next Step'
- [ ] Fill Step 3 (Course Selection) and click 'Next Step'
- [ ] Handle Step 4 (File Upload) and click 'Submit Application'
- [ ] Capture updated Student Dashboard screenshot
- [ ] Switch role to Registrar Admin
- [ ] Capture Admin Dashboard screenshot
- [ ] Review submissions -> Jane Doe dossier
- [ ] Verify Documents
- [ ] Approve Admission
- [ ] Switch role back to student
- [ ] Verify 'Approved' status and capture screenshot
- [ ] Pay Enrollment Fee
- [ ] Fill payment form and submit
- [ ] Wait for payment success, go to dashboard
- [ ] Capture final Student Dashboard (Enrolled)

## Status Update
- Unable to run browser automation because the open_browser_url tool failed with the error: "local chrome mode is only supported on Linux".
- This system runs on Windows, preventing the browser agent from executing the test flow.
