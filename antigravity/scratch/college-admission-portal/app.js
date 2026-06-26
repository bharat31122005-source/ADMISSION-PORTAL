/* ==========================================================================
   APEX UNIVERSITY ADMISSION PORTAL ENGINE
   ========================================================================== */

// 1. DATA STORES & INITS
const COURSES_DATA = [
    { id: "eng-cs", name: "B.Tech Computer Science & Engineering", department: "Engineering", duration: "4 Years", fee: "$12,500 / sem", eligibility: "Min 80% in High School (Maths/Physics)" },
    { id: "eng-ee", name: "B.Tech Electronics & Electrical Engineering", department: "Engineering", duration: "4 Years", fee: "$11,500 / sem", eligibility: "Min 75% in High School (Maths/Physics)" },
    { id: "eng-me", name: "B.Tech Mechanical Engineering", department: "Engineering", duration: "4 Years", fee: "$11,000 / sem", eligibility: "Min 70% in High School (Maths/Physics)" },
    { id: "mgt-bba", name: "BBA Business Analytics", department: "Management", duration: "3 Years", fee: "$9,500 / sem", eligibility: "Min 65% in High School (Any stream)" },
    { id: "mgt-mba", name: "MBA Finance & Strategy", department: "Management", duration: "2 Years", fee: "$14,000 / sem", eligibility: "Min 60% in Graduation & Test score" },
    { id: "des-bdes", name: "B.Des Communication & Interaction Design", department: "Design", duration: "4 Years", fee: "$10,500 / sem", eligibility: "Min 60% in High School & Portfolio" },
    { id: "sci-ds", name: "B.Sc Data Science & Statistics", department: "Science", duration: "3 Years", fee: "$8,000 / sem", eligibility: "Min 75% in High School (Maths)" },
    { id: "sci-bt", name: "B.Sc Biotechnology", department: "Science", duration: "3 Years", fee: "$8,500 / sem", eligibility: "Min 70% in High School (Biology)" }
];

const TIMELINE_DATA = [
    { date: "June 01, 2026", title: "Registrations Open", desc: "Online applications portal opens for all undergraduate and postgraduate domains.", status: "completed" },
    { date: "July 15, 2026", title: "Document Submission Deadline", desc: "Last date to upload high school and qualify examination credentials.", status: "active" },
    { date: "July 25, 2026", title: "First Merit Listing", desc: "Registrar publishes the first list of selected candidates and cutoff percentages.", status: "pending" },
    { date: "August 05, 2026", title: "Counseling & Seat Selection", desc: "In-person and virtual verification sessions to assign academic major blocks.", status: "pending" },
    { date: "August 15, 2026", title: "Fee Payment & Enrollment", desc: "Payment checkout lock deadline to issue student ID cards and university emails.", status: "pending" }
];

const FAQ_DATA = [
    { q: "What is the qualification criteria for international applicants?", a: "International applicants must hold equivalent high school credentials evaluated by WES, along with TOEFL (min 80) or IELTS (min 6.5) bands." },
    { q: "Can I apply to multiple streams simultaneously?", a: "Yes, you can specify up to two choices during submission. Your application will first be assessed for your primary department preference." },
    { q: "How long does the document verification process take?", a: "Typically, our registrar office reviews high school transcripts and identity proof records within 3 to 5 business days." },
    { q: "Is the registration fee of $150 refundable?", a: "No, the initial registration fee covers server costs and document scrutiny efforts and is strictly non-refundable." }
];

// Preloaded mock database records to make the portal feel populated.
const DEFAULT_APPLICANTS = [
    {
        id: "AP26001",
        fullName: "Sarah Jenkins",
        email: "sarah.j@gmail.com",
        phone: "+1 415 889 2201",
        dob: "2008-04-12",
        gender: "Female",
        guardianName: "Robert Jenkins",
        board: "IB Diploma Programme",
        school: "Oakwood High",
        gradYear: "2026",
        scoreType: "GPA",
        score: "3.90",
        department: "Engineering",
        course: "B.Tech Computer Science & Engineering",
        status: "Submitted",
        dateSubmitted: "2026-06-20",
        dateVerified: "",
        dateApproved: "",
        datePaid: "",
        documents: [
            { name: "sarah_transcript.pdf", type: "marksheet", size: "1.4 MB" },
            { name: "sarah_passport.jpg", type: "idproof", size: "850 KB" }
        ],
        notifications: [
            { id: "n1", title: "Application Received", desc: "Your application is successfully lodged. Documents are awaiting scrutiny.", time: "6 days ago" }
        ]
    },
    {
        id: "AP26002",
        fullName: "David Lee",
        email: "david.lee@outlook.com",
        phone: "+1 650 334 9901",
        dob: "2007-09-24",
        gender: "Male",
        guardianName: "Stephen Lee",
        board: "CBSE India",
        school: "Delhi Public School",
        gradYear: "2026",
        scoreType: "Percentage",
        score: "94.8",
        department: "Engineering",
        course: "B.Tech Computer Science & Engineering",
        status: "Verified",
        dateSubmitted: "2026-06-18",
        dateVerified: "2026-06-21",
        dateApproved: "",
        datePaid: "",
        documents: [
            { name: "david_marks.pdf", type: "marksheet", size: "2.1 MB" },
            { name: "david_nid.pdf", type: "idproof", size: "1.1 MB" }
        ],
        notifications: [
            { id: "n1", title: "Application Received", desc: "Your application is successfully lodged. Documents are awaiting scrutiny.", time: "8 days ago" },
            { id: "n2", title: "Documents Verified", desc: "Registrar has approved your academic records. Seat allotment list awaiting.", time: "5 days ago" }
        ]
    },
    {
        id: "AP26003",
        fullName: "Aisha Patel",
        email: "aisha.design@gmail.com",
        phone: "+44 7700 900077",
        dob: "2008-01-05",
        gender: "Female",
        guardianName: "Faisal Patel",
        board: "UK A-Levels",
        school: "Westminster Academy",
        gradYear: "2026",
        scoreType: "GPA",
        score: "3.75",
        department: "Design",
        course: "B.Des Communication & Interaction Design",
        status: "Approved",
        dateSubmitted: "2026-06-15",
        dateVerified: "2026-06-17",
        dateApproved: "2026-06-22",
        datePaid: "",
        documents: [
            { name: "aisha_alevels.pdf", type: "marksheet", size: "3.2 MB" },
            { name: "aisha_id.png", type: "idproof", size: "1.9 MB" }
        ],
        notifications: [
            { id: "n1", title: "Application Received", desc: "Your application is successfully lodged.", time: "11 days ago" },
            { id: "n2", title: "Documents Verified", desc: "Registrar has approved your academic records.", time: "9 days ago" },
            { id: "n3", title: "Admission Approved", desc: "Congratulations! Your admission is approved. Please complete the registration payment to secure your seat.", time: "4 days ago" }
        ]
    },
    {
        id: "AP26004",
        fullName: "Marcus Aurelius",
        email: "marcus.a@yahoo.com",
        phone: "+39 06 1234567",
        dob: "2007-11-30",
        gender: "Male",
        guardianName: "Antoninus Pius",
        board: "Italian Liceo",
        school: "Liceo Classico Quirino",
        gradYear: "2025",
        scoreType: "Percentage",
        score: "88.0",
        department: "Science",
        course: "B.Sc Data Science & Statistics",
        status: "Enrolled",
        dateSubmitted: "2026-06-12",
        dateVerified: "2026-06-14",
        dateApproved: "2026-06-16",
        datePaid: "2026-06-17",
        documents: [
            { name: "marcus_grades.pdf", type: "marksheet", size: "1.7 MB" },
            { name: "marcus_passport.pdf", type: "idproof", size: "2.4 MB" }
        ],
        notifications: [
            { id: "n1", title: "Application Received", desc: "Your application is successfully lodged.", time: "14 days ago" },
            { id: "n2", title: "Documents Verified", desc: "Registrar has approved your academic records.", time: "12 days ago" },
            { id: "n3", title: "Admission Approved", desc: "Congratulations! Your admission is approved.", time: "10 days ago" },
            { id: "n4", title: "Enrollment Complete", desc: "Fee Payment received. Welcome to Apex University! Your Roll Number is AP26_SCI04.", time: "9 days ago" }
        ]
    },
    {
        id: "AP26005",
        fullName: "Clara Oswald",
        email: "clara.o@gmail.com",
        phone: "+44 7700 900122",
        dob: "2008-05-18",
        gender: "Female",
        guardianName: "Dave Oswald",
        board: "UK A-Levels",
        school: "Coal Hill Academy",
        gradYear: "2026",
        scoreType: "GPA",
        score: "2.20",
        department: "Management",
        course: "BBA Business Analytics",
        status: "Rejected",
        dateSubmitted: "2026-06-10",
        dateVerified: "2026-06-12",
        dateApproved: "",
        datePaid: "",
        documents: [
            { name: "clara_alevels.pdf", type: "marksheet", size: "1.1 MB" },
            { name: "clara_id.jpg", type: "idproof", size: "750 KB" }
        ],
        notifications: [
            { id: "n1", title: "Application Received", desc: "Your application is successfully lodged.", time: "16 days ago" },
            { id: "n2", title: "Application Status Update", desc: "We regret to inform you that your application did not meet the minimum eligibility requirements for our Management programs.", time: "14 days ago" }
        ]
    }
];

// Setup default LocalStorage values if not already present.
if (!localStorage.getItem("apex_applicants")) {
    localStorage.setItem("apex_applicants", JSON.stringify(DEFAULT_APPLICANTS));
}

// 2. STATE MANAGER
const State = {
    user: null, // Logged in user details: { email, fullName, role, regId }
    currentView: "landing", // landing | student | admin
    currentSubView: "dashboard", // student: dashboard | apply | pay. admin: dashboard | review
    applicants: JSON.parse(localStorage.getItem("apex_applicants")),
    activeReviewApplicant: null, // holds applicant detail currently shown in admin drawer
    uploadedFiles: {} // temporarily stores uploaded mock file objects { type: { name, size } }
};

// ==========================================================================
// TOAST NOTIFICATIONS HELPER
// ==========================================================================
function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    // Icon selectors based on toast type
    let icon = "";
    if (type === "success") {
        icon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    } else if (type === "warning") {
        icon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
    } else {
        icon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
    }
    
    toast.innerHTML = `
        ${icon}
        <span class="toast-msg">${message}</span>
    `;
    container.appendChild(toast);
    
    // Animation timeout to remove
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateX(50px)";
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// ==========================================================================
// CORE LAYOUT VIEW CONTROLLER
// ==========================================================================
function navigateToView(viewName) {
    // 1. Deactivate all views
    document.querySelectorAll(".app-view").forEach(view => view.classList.remove("active"));
    
    // 2. Activate target view
    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) {
        targetView.classList.add("active");
        State.currentView = viewName;
    }
    
    // 3. Reset main header navigation highlights
    document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));
    
    if (viewName === "landing") {
        // Show landing elements in nav
        document.getElementById("main-nav").style.display = "flex";
        document.getElementById("btn-view-toggle").classList.add("hidden");
    } else {
        // Hide landing elements and show demo toggle
        document.getElementById("main-nav").style.display = "none";
        document.getElementById("btn-view-toggle").classList.remove("hidden");
        
        // Reset subview navigations inside portal panels
        if (viewName === "student") {
            navigateToSubView("student", "dashboard");
        } else if (viewName === "admin") {
            navigateToSubView("admin", "dashboard");
        }
    }
    
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigateToSubView(role, subviewName) {
    const parentContainer = document.getElementById(`view-${role}`);
    if (!parentContainer) return;
    
    // Hide all sub-views in this role
    parentContainer.querySelectorAll(".sub-view").forEach(sub => sub.classList.remove("active"));
    
    // Show target sub-view
    const targetSubView = parentContainer.querySelector(`#sub-view-${role}-${subviewName}`);
    if (targetSubView) {
        targetSubView.classList.add("active");
        State.currentSubView = subviewName;
    }
    
    // Update sidebar navigation active item styling
    parentContainer.querySelectorAll(".menu-item").forEach(btn => {
        btn.classList.remove("active");
        if (btn.id === `menu-${role}-${subviewName}`) {
            btn.classList.add("active");
        }
    });

    // Sub-view updates
    if (role === "student") {
        if (subviewName === "dashboard") {
            renderStudentDashboard();
        } else if (subviewName === "apply") {
            initWizardForm();
        } else if (subviewName === "pay") {
            renderInvoice();
        }
    } else if (role === "admin") {
        if (subviewName === "dashboard") {
            renderAdminDashboardStats();
        } else if (subviewName === "review") {
            renderAdminRegistryTable();
        }
    }
}

// ==========================================================================
// THEME & RENDER LANDING ELEMENTS
// ==========================================================================
function setupThemeToggler() {
    const themeBtn = document.getElementById("theme-toggle");
    const sunIcon = themeBtn.querySelector(".sun-icon");
    const moonIcon = themeBtn.querySelector(".moon-icon");
    
    themeBtn.addEventListener("click", () => {
        if (document.body.classList.contains("light-theme")) {
            document.body.classList.replace("light-theme", "dark-theme");
            sunIcon.classList.add("hidden");
            moonIcon.classList.remove("hidden");
            showToast("Dark mode activated", "success");
        } else {
            document.body.classList.replace("dark-theme", "light-theme");
            moonIcon.classList.add("hidden");
            sunIcon.classList.remove("hidden");
            showToast("Light mode activated", "success");
        }
    });
}

function renderLandingComponents() {
    // 1. Render Courses Grid
    const coursesContainer = document.getElementById("courses-container");
    coursesContainer.innerHTML = COURSES_DATA.map(course => `
        <div class="course-card glass" data-dept="${course.department}">
            <span class="course-tag">${course.department}</span>
            <h3>${course.name}</h3>
            <p class="course-desc">${course.eligibility}</p>
            <div class="course-meta">
                <span>Duration: <strong>${course.duration}</strong></span>
                <span>Est. Tuition: <strong>${course.fee}</strong></span>
            </div>
            <button class="btn btn-primary btn-sm btn-apply-course" data-course-dept="${course.department}" data-course-name="${course.name}" style="margin-top: 16px;">Apply Now</button>
        </div>
    `).join("");

    // Hook Course Card CTA Buttons
    document.querySelectorAll(".btn-apply-course").forEach(btn => {
        btn.addEventListener("click", () => {
            if (!State.user) {
                openAuthModal("register");
                showToast("Please register or login to fill the application.", "warning");
            } else {
                navigateToView("student");
                navigateToSubView("student", "apply");
                // Pre-fill fields in Step 3
                document.getElementById("pref-department").value = btn.dataset.courseDept;
                updateCourseDropdown(btn.dataset.courseDept);
                document.getElementById("pref-course").value = btn.dataset.courseName;
            }
        });
    });

    // Course Search & Filtering Logic
    const searchInput = document.getElementById("course-search");
    searchInput.addEventListener("input", filterCourses);
    
    document.querySelectorAll("#course-filters .filter-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            document.querySelectorAll("#course-filters .filter-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            filterCourses();
        });
    });

    function filterCourses() {
        const query = searchInput.value.toLowerCase();
        const activeFilter = document.querySelector("#course-filters .filter-btn.active").dataset.filter;
        
        document.querySelectorAll(".course-card").forEach(card => {
            const matchesQuery = card.querySelector("h3").innerText.toLowerCase().includes(query) || 
                                 card.querySelector(".course-desc").innerText.toLowerCase().includes(query);
            const matchesFilter = activeFilter === "all" || card.dataset.dept === activeFilter;
            
            if (matchesQuery && matchesFilter) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    }

    // 2. Render Timeline Map
    const timelineContainer = document.getElementById("timeline-container");
    timelineContainer.innerHTML = TIMELINE_DATA.map(step => `
        <div class="timeline-item ${step.status}">
            <div class="timeline-badge"></div>
            <div class="timeline-date">${step.date}</div>
            <div class="timeline-content glass">
                <h4>${step.title}</h4>
                <p>${step.desc}</p>
            </div>
        </div>
    `).join("");

    // 3. Render FAQ Accordions
    const faqContainer = document.getElementById("faq-container");
    faqContainer.innerHTML = FAQ_DATA.map((faq, i) => `
        <div class="faq-item glass">
            <button class="faq-question">
                <span>${faq.q}</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </button>
            <div class="faq-answer">
                <p>${faq.a}</p>
            </div>
        </div>
    `).join("");

    // Hook accordion triggers
    document.querySelectorAll(".faq-question").forEach(qBtn => {
        qBtn.addEventListener("click", () => {
            const item = qBtn.parentElement;
            const wasActive = item.classList.contains("active");
            
            // Close all FAQ items
            document.querySelectorAll(".faq-item").forEach(f => f.classList.remove("active"));
            
            // Toggle clicked item
            if (!wasActive) {
                item.classList.add("active");
            }
        });
    });
}

// ==========================================================================
// AUTHENTICATION SYSTEM (LOGIN / REGISTRATION)
// ==========================================================================
function openAuthModal(defaultTab = "login") {
    const modal = document.getElementById("auth-modal-overlay");
    modal.classList.remove("hidden");
    switchAuthTab(defaultTab);
}

function closeAuthModal() {
    document.getElementById("auth-modal-overlay").classList.add("hidden");
}

function switchAuthTab(tab) {
    const loginTab = document.getElementById("tab-login");
    const regTab = document.getElementById("tab-register");
    const loginPanel = document.getElementById("panel-login");
    const regPanel = document.getElementById("panel-register");

    if (tab === "login") {
        loginTab.classList.add("active");
        regTab.classList.remove("active");
        loginPanel.classList.add("active");
        regPanel.classList.remove("active");
    } else {
        regTab.classList.add("active");
        loginTab.classList.remove("active");
        regPanel.classList.add("active");
        loginPanel.classList.remove("active");
    }
}

function setupAuthLogic() {
    // Open/Close buttons
    document.getElementById("btn-open-login").addEventListener("click", () => openAuthModal("login"));
    document.getElementById("btn-close-auth-modal").addEventListener("click", closeAuthModal);
    document.getElementById("tab-login").addEventListener("click", () => switchAuthTab("login"));
    document.getElementById("tab-register").addEventListener("click", () => switchAuthTab("register"));
    
    // Close on overlay click
    document.getElementById("auth-modal-overlay").addEventListener("click", (e) => {
        if (e.target.id === "auth-modal-overlay") closeAuthModal();
    });

    // Handle Login Submit
    document.getElementById("form-login").addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("login-email").value.trim().toLowerCase();
        const pass = document.getElementById("login-password").value;

        let loginSuccess = false;
        
        if (email === "student@apex.edu" && pass === "student") {
            // Log in as pre-seeded demo student
            State.user = {
                email: "student@apex.edu",
                fullName: "Jane Doe",
                role: "student",
                regId: "AP26009"
            };
            loginSuccess = true;
        } else if (email === "admin@apex.edu" && pass === "admin") {
            // Log in as registrar staff
            State.user = {
                email: "admin@apex.edu",
                fullName: "Principal Registrar",
                role: "admin",
                regId: "STAFF01"
            };
            loginSuccess = true;
        } else {
            // Check if user is registered in localStorage (for student accounts created dynamically)
            const applicants = JSON.parse(localStorage.getItem("apex_applicants"));
            const match = applicants.find(app => app.email.toLowerCase() === email);
            if (match) {
                State.user = {
                    email: match.email,
                    fullName: match.fullName,
                    role: "student",
                    regId: match.id
                };
                loginSuccess = true;
            }
        }

        if (loginSuccess) {
            updateHeaderNavForUser();
            closeAuthModal();
            showToast(`Welcome back, ${State.user.fullName}!`, "success");
            
            if (State.user.role === "admin") {
                navigateToView("admin");
            } else {
                navigateToView("student");
            }
        } else {
            showToast("Invalid credentials. Try our demo login details.", "error");
        }
    });

    // Handle Registration Submit
    document.getElementById("form-register").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("reg-fullname").value.trim();
        const email = document.getElementById("reg-email").value.trim().toLowerCase();
        const pass = document.getElementById("reg-password").value;

        if (pass.length < 6) {
            showToast("Password must be at least 6 characters.", "error");
            return;
        }

        // Duplicate Check
        const applicants = JSON.parse(localStorage.getItem("apex_applicants"));
        if (applicants.some(app => app.email.toLowerCase() === email) || email === "student@apex.edu" || email === "admin@apex.edu") {
            showToast("An account with this email already exists.", "warning");
            return;
        }

        // Generate unique Registration ID
        const serial = String(applicants.length + 1).padStart(3, "0");
        const regId = `AP26${serial}`;

        // Create new blank record in applicants storage
        const newRecord = {
            id: regId,
            fullName: name,
            email: email,
            phone: "",
            dob: "",
            gender: "",
            guardianName: "",
            board: "",
            school: "",
            gradYear: "",
            scoreType: "Percentage",
            score: "",
            department: "",
            course: "",
            status: "", // Blank status means application form not yet filled
            dateSubmitted: "",
            dateVerified: "",
            dateApproved: "",
            datePaid: "",
            documents: [],
            notifications: [
                { id: "reg-wel", title: "Portal Account Created", desc: "Welcome to Apex University. Access the Application Form tab to complete registration.", time: "Just now" }
            ]
        };

        applicants.push(newRecord);
        localStorage.setItem("apex_applicants", JSON.stringify(applicants));
        State.applicants = applicants;

        // Auto Login
        State.user = {
            email: email,
            fullName: name,
            role: "student",
            regId: regId
        };

        updateHeaderNavForUser();
        closeAuthModal();
        showToast("Registration successful! Account generated.", "success");
        navigateToView("student");
        navigateToSubView("student", "apply");
    });

    // Handle logout
    document.getElementById("btn-dropdown-logout").addEventListener("click", handleLogout);
}

function handleLogout() {
    State.user = null;
    document.getElementById("user-menu").classList.add("hidden");
    document.getElementById("btn-open-login").classList.remove("hidden");
    document.getElementById("btn-dropdown-admin").classList.add("hidden");
    navigateToView("landing");
    showToast("Logged out successfully.", "info");
}

function updateHeaderNavForUser() {
    if (!State.user) return;
    
    const userMenu = document.getElementById("user-menu");
    const loginBtn = document.getElementById("btn-open-login");
    const avatar = document.getElementById("avatar-letters");
    const drpName = document.getElementById("dropdown-user-name");
    const drpEmail = document.getElementById("dropdown-user-email");
    const btnAdmin = document.getElementById("btn-dropdown-admin");

    // Initials for avatar
    const initials = State.user.fullName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
    avatar.innerText = initials;
    drpName.innerText = State.user.fullName;
    drpEmail.innerText = State.user.email;
    
    // Hide default login button, show avatar dropdown
    loginBtn.classList.add("hidden");
    userMenu.classList.remove("hidden");

    if (State.user.role === "admin") {
        btnAdmin.classList.remove("hidden");
    } else {
        btnAdmin.classList.add("hidden");
    }
}

// ==========================================================================
// RUN STUDENT INTERFACE (DASHBOARD & WIZARD STAGES)
// ==========================================================================
function renderStudentDashboard() {
    if (!State.user) return;

    // Get candidate's record
    const record = State.applicants.find(app => app.id === State.user.regId);
    if (!record) return;

    // Update Sidebar/Header profiles
    document.getElementById("sidebar-name").innerText = record.fullName;
    document.getElementById("sidebar-id").innerText = `Reg ID: ${record.id}`;
    const initials = record.fullName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase();
    document.getElementById("sidebar-avatar").innerText = initials;
    document.getElementById("banner-user-name").innerText = record.fullName.split(" ")[0];

    // Notification badges
    const unreadCount = record.notifications.length;
    const badge = document.getElementById("notif-badge");
    if (unreadCount > 0) {
        badge.innerText = unreadCount;
        badge.classList.remove("hidden");
    } else {
        badge.classList.add("hidden");
    }

    // Render Notifications Dropdown Content
    const notifContainer = document.getElementById("notif-list-container");
    if (record.notifications.length === 0) {
        notifContainer.innerHTML = `<p class="empty-notif">No new announcements.</p>`;
    } else {
        notifContainer.innerHTML = record.notifications.map(not => `
            <div class="notif-item">
                <span class="notif-title">${not.title}</span>
                <span class="notif-desc">${not.desc}</span>
                <span class="notif-time">${not.time}</span>
            </div>
        `).reverse().join(""); // display newest on top
    }

    // Toggle main workspace depending on Application Submission status
    const summaryList = document.getElementById("summary-details-list");
    const stepper = document.getElementById("status-stepper");

    if (!record.status) {
        // Step 0: No application has been submitted
        stepper.style.opacity = "0.3";
        // Reset steppers
        document.querySelectorAll(".status-stepper .step").forEach(s => {
            s.classList.remove("active", "completed");
        });
        document.querySelectorAll(".status-stepper .step-connector").forEach(c => {
            c.className = "step-connector";
        });
        
        summaryList.innerHTML = `
            <div class="no-app-state">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
                <p>You haven't submitted your admission application yet.</p>
                <button class="btn btn-primary" id="btn-dash-start-apply">Start Application</button>
            </div>
        `;
        document.getElementById("btn-dash-start-apply").addEventListener("click", () => {
            navigateToSubView("student", "apply");
        });
        
        document.getElementById("dashboard-docs-list").innerHTML = `
            <p class="empty-docs-text">No documents submitted yet. Start your application form to upload.</p>
        `;
    } else {
        // Application exists
        stepper.style.opacity = "1";
        updateStatusStepperVisuals(record);

        // Render Summary Details
        summaryList.innerHTML = `
            <div class="summary-row">
                <span>Application ID</span>
                <strong>${record.id}</strong>
            </div>
            <div class="summary-row">
                <span>Course Program</span>
                <strong>${record.course}</strong>
            </div>
            <div class="summary-row">
                <span>Education Board</span>
                <strong>${record.board}</strong>
            </div>
            <div class="summary-row">
                <span>Qualification Score</span>
                <strong>${record.score} (${record.scoreType})</strong>
            </div>
            <div class="summary-row">
                <span>Submission Date</span>
                <strong>${record.dateSubmitted}</strong>
            </div>
            <div class="summary-row" style="align-items: center;">
                <span>Admission Decision</span>
                <span class="status-pill ${record.status.toLowerCase()}">${record.status}</span>
            </div>
        `;

        if (record.status === "Approved") {
            summaryList.innerHTML += `
                <button class="btn btn-success btn-block" id="btn-dash-pay" style="margin-top: 16px;">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
                    Pay Enrollment Fee ($150)
                </button>
            `;
            document.getElementById("btn-dash-pay").addEventListener("click", () => navigateToSubView("student", "pay"));
        } else if (record.status === "Enrolled") {
            summaryList.innerHTML += `
                <div class="welcome-banner glass" style="margin-top: 16px; border-left: 4px solid var(--success); background-color: rgba(16, 185, 129, 0.05); padding: 16px;">
                    <h5 style="color: var(--success); font-weight: 700; margin-bottom: 4px;">Successfully Enrolled</h5>
                    <p style="font-size: 0.8rem; margin: 0;">Congratulations! You have completed fee payment. Roll number AP26_${record.department.substring(0,3).toUpperCase()}_${record.id.slice(-2)} is locked.</p>
                </div>
            `;
        }

        // Render Uploaded Documents
        const docsContainer = document.getElementById("dashboard-docs-list");
        if (record.documents.length === 0) {
            docsContainer.innerHTML = `<p class="empty-docs-text">No documents attached.</p>`;
        } else {
            docsContainer.innerHTML = record.documents.map(doc => {
                let badgeClass = "pending";
                let statusText = "Pending Review";
                
                if (record.status === "Verified" || record.status === "Approved" || record.status === "Enrolled") {
                    badgeClass = "verified";
                    statusText = "Verified Check";
                } else if (record.status === "Rejected") {
                    badgeClass = "rejected";
                    statusText = "Scrutiny Failure";
                }

                return `
                    <div class="doc-status-item">
                        <div class="doc-file-info">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
                            <div>
                                <span class="doc-name">${doc.name}</span>
                                <span class="doc-size">${doc.size}</span>
                            </div>
                        </div>
                        <span class="status-indicator-badge ${badgeClass}">${statusText}</span>
                    </div>
                `;
            }).join("");
        }
    }
}

function updateStatusStepperVisuals(record) {
    const s = record.status;
    const stepSub = document.getElementById("step-submitted");
    const stepVer = document.getElementById("step-verified");
    const stepApp = document.getElementById("step-approved");
    const stepPaid = document.getElementById("step-paid");
    
    const conn1 = document.getElementById("connector-1");
    const conn2 = document.getElementById("connector-2");
    const conn3 = document.getElementById("connector-3");

    // Reset classes
    [stepSub, stepVer, stepApp, stepPaid].forEach(el => el.className = "step");
    [conn1, conn2, conn3].forEach(el => el.className = "step-connector");

    // Submitted Date
    document.getElementById("step-date-submitted").innerText = record.dateSubmitted || "-";
    document.getElementById("step-date-verified").innerText = record.dateVerified || "Awaiting verification";
    document.getElementById("step-date-approved").innerText = record.dateApproved || "Pending approval";
    document.getElementById("step-date-paid").innerText = record.datePaid || "Unpaid";

    if (s === "Submitted") {
        stepSub.classList.add("active");
    } else if (s === "Verified") {
        stepSub.classList.add("completed");
        conn1.classList.add("active");
        stepVer.classList.add("active");
    } else if (s === "Approved") {
        stepSub.classList.add("completed");
        conn1.classList.add("completed");
        stepVer.classList.add("completed");
        conn2.classList.add("active");
        stepApp.classList.add("active");
    } else if (s === "Enrolled") {
        stepSub.classList.add("completed");
        conn1.classList.add("completed");
        stepVer.classList.add("completed");
        conn2.classList.add("completed");
        stepApp.classList.add("completed");
        conn3.classList.add("completed");
        stepPaid.classList.add("completed");
    } else if (s === "Rejected") {
        stepSub.classList.add("completed");
        conn1.classList.add("completed");
        stepVer.classList.add("rejected"); // Styling custom border / icon can look red
        stepVer.querySelector(".step-icon").style.backgroundColor = "var(--danger)";
        stepVer.querySelector(".step-icon").style.borderColor = "var(--danger)";
        stepVer.querySelector(".step-icon").style.color = "white";
        document.getElementById("step-date-verified").innerText = "Failed validation";
    }
}

// Step Application Wizard Controls
function initWizardForm() {
    if (!State.user) return;
    
    // Check if application is already filed
    const record = State.applicants.find(app => app.id === State.user.regId);
    if (record && record.status) {
        showToast("You have already filed an application! Redirecting to status tracker.", "warning");
        navigateToSubView("student", "dashboard");
        return;
    }

    // Set first wizard page active
    switchWizardStep(1);
    document.getElementById("admission-form").reset();
    
    // Fill default values from account profile if available
    document.getElementById("applicant-fullname").value = State.user.fullName;
    document.getElementById("applicant-email").value = State.user.email;

    // Reset uploaded files state
    State.uploadedFiles = {};
    document.querySelectorAll(".file-info-name").forEach(el => el.innerText = "");
    document.querySelectorAll(".drop-zone").forEach(dz => dz.classList.remove("dragover"));
}

function switchWizardStep(stepNum) {
    document.querySelectorAll(".wizard-step-content").forEach(el => el.classList.remove("active"));
    document.getElementById(`wizard-step-${stepNum}`).classList.add("active");
    
    // Update step indicator header
    document.querySelectorAll(".indicator-step").forEach(el => {
        el.className = "indicator-step";
        const step = parseInt(el.dataset.step);
        if (step === stepNum) {
            el.classList.add("active");
        } else if (step < stepNum) {
            el.classList.add("completed");
        }
    });
}

function updateCourseDropdown(dept) {
    const courseSelect = document.getElementById("pref-course");
    courseSelect.disabled = false;
    courseSelect.innerHTML = `<option value="" disabled selected>Select a Major Program</option>`;
    
    const filtered = COURSES_DATA.filter(c => c.department === dept);
    filtered.forEach(c => {
        const option = document.createElement("option");
        option.value = c.name;
        option.innerText = c.name;
        courseSelect.appendChild(option);
    });
}

function setupWizardHandlers() {
    // Dynamic stream selector
    document.getElementById("pref-department").addEventListener("change", (e) => {
        updateCourseDropdown(e.target.value);
    });

    // Next step triggers
    document.querySelectorAll(".btn-next-step").forEach(btn => {
        btn.addEventListener("click", () => {
            const currentStep = parseInt(btn.dataset.current);
            if (validateWizardStep(currentStep)) {
                switchWizardStep(currentStep + 1);
            }
        });
    });

    // Prev step triggers
    document.querySelectorAll(".btn-prev-step").forEach(btn => {
        btn.addEventListener("click", () => {
            const currentStep = parseInt(btn.dataset.current);
            switchWizardStep(currentStep - 1);
        });
    });

    // Setup drag and drop listeners
    setupFileDropZone("dz-marksheet", "file-marksheet", "marksheet");
    setupFileDropZone("dz-idproof", "file-idproof", "idproof");

    // Form Submission Handlers
    document.getElementById("admission-form").addEventListener("submit", (e) => {
        e.preventDefault();
        
        // Final Document Validation check
        if (!State.uploadedFiles["marksheet"] || !State.uploadedFiles["idproof"]) {
            showToast("Please upload both required documents for verification.", "error");
            return;
        }

        const applicants = JSON.parse(localStorage.getItem("apex_applicants"));
        const index = applicants.findIndex(app => app.id === State.user.regId);

        if (index === -1) {
            showToast("System session error. Record not found.", "error");
            return;
        }

        // Pull Form inputs
        const targetRecord = applicants[index];
        targetRecord.fullName = document.getElementById("applicant-fullname").value.trim();
        targetRecord.phone = document.getElementById("applicant-phone").value.trim();
        targetRecord.dob = document.getElementById("applicant-dob").value;
        targetRecord.gender = document.getElementById("applicant-gender").value;
        targetRecord.guardianName = document.getElementById("applicant-guardian").value.trim();
        
        targetRecord.board = document.getElementById("acad-board").value.trim();
        targetRecord.school = document.getElementById("acad-school").value.trim();
        targetRecord.gradYear = document.getElementById("acad-year").value;
        targetRecord.scoreType = document.getElementById("acad-score-type").value;
        targetRecord.score = document.getElementById("acad-score").value;
        
        targetRecord.department = document.getElementById("pref-department").value;
        targetRecord.course = document.getElementById("pref-course").value;
        
        targetRecord.status = "Submitted";
        
        // Add current timestamp
        const today = new Date().toISOString().split("T")[0];
        targetRecord.dateSubmitted = today;
        
        // Documents array assignment
        targetRecord.documents = [
            { name: State.uploadedFiles["marksheet"].name, type: "marksheet", size: State.uploadedFiles["marksheet"].size },
            { name: State.uploadedFiles["idproof"].name, type: "idproof", size: State.uploadedFiles["idproof"].size }
        ];

        // Push inbox notification
        targetRecord.notifications.push({
            id: `not-${Date.now()}`,
            title: "Application Submitted Successfully",
            desc: `Your admission dossier for ${targetRecord.course} is undergoing scrutiny. Check back for merit listings.`,
            time: "Just now"
        });

        // Save
        applicants[index] = targetRecord;
        localStorage.setItem("apex_applicants", JSON.stringify(applicants));
        State.applicants = applicants;

        showToast("Application submitted successfully!", "success");
        navigateToSubView("student", "dashboard");
    });
}

function validateWizardStep(stepNum) {
    if (stepNum === 1) {
        const name = document.getElementById("applicant-fullname").value.trim();
        const email = document.getElementById("applicant-email").value.trim();
        const phone = document.getElementById("applicant-phone").value.trim();
        const dob = document.getElementById("applicant-dob").value;
        const gender = document.getElementById("applicant-gender").value;
        const guardian = document.getElementById("applicant-guardian").value.trim();

        if (!name || !email || !phone || !dob || !gender || !guardian) {
            showToast("Please fill all mandatory personal details.", "warning");
            return false;
        }
    } else if (stepNum === 2) {
        const board = document.getElementById("acad-board").value.trim();
        const school = document.getElementById("acad-school").value.trim();
        const year = document.getElementById("acad-year").value;
        const score = document.getElementById("acad-score").value;

        if (!board || !school || !year || !score) {
            showToast("Please provide complete academic records.", "warning");
            return false;
        }
    } else if (stepNum === 3) {
        const dept = document.getElementById("pref-department").value;
        const course = document.getElementById("pref-course").value;

        if (!dept || !course) {
            showToast("Please select your preferred academic specialization.", "warning");
            return false;
        }
    }
    return true;
}

function setupFileDropZone(dzId, inputId, docType) {
    const dz = document.getElementById(dzId);
    const input = document.getElementById(inputId);
    const textLabel = dz.querySelector(".file-info-name");

    // Sync input clicks
    dz.addEventListener("click", () => input.click());

    // Highlight border on hover drag
    ["dragenter", "dragover"].forEach(evt => {
        dz.addEventListener(evt, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dz.classList.add("dragover");
        }, false);
    });

    ["dragleave", "drop"].forEach(evt => {
        dz.addEventListener(evt, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dz.classList.remove("dragover");
        }, false);
    });

    dz.addEventListener("drop", (e) => {
        const files = e.dataTransfer.files;
        if (files.length) {
            handleMockFileUpload(files[0], docType, textLabel);
        }
    });

    input.addEventListener("change", (e) => {
        if (input.files.length) {
            handleMockFileUpload(input.files[0], docType, textLabel);
        }
    });
}

function handleMockFileUpload(file, docType, textLabelEl) {
    // Basic format checks
    const allowed = [".pdf", ".png", ".jpg", ".jpeg"];
    const ext = file.name.substring(file.name.lastIndexOf(".")).toLowerCase();
    
    if (!allowed.includes(ext)) {
        showToast("Invalid file type. Please upload a PDF or image.", "error");
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        showToast("File size exceeds 5MB limit.", "error");
        return;
    }

    // Format size display
    const sizeMB = (file.size / (1024 * 1024)).toFixed(2) + " MB";
    
    // Store in global state
    State.uploadedFiles[docType] = {
        name: file.name,
        size: sizeMB
    };

    // Update screen text
    textLabelEl.innerText = `Uploaded: ${file.name} (${sizeMB})`;
    showToast(`Uploaded ${file.name} successfully.`, "success");
}

// ==========================================================================
// MOCK FEE PAYMENT PORTAL
// ==========================================================================
function renderInvoice() {
    if (!State.user) return;
    
    const record = State.applicants.find(app => app.id === State.user.regId);
    if (!record) return;

    document.getElementById("invoice-reg-id").innerText = record.id;
    document.getElementById("invoice-program").innerText = record.course;

    const courseDetails = COURSES_DATA.find(c => c.name === record.course);
    if (courseDetails) {
        document.getElementById("invoice-tuition").innerText = courseDetails.fee;
    }

    // Reset card inputs
    document.getElementById("payment-form").reset();
    document.getElementById("pay-status-message").classList.add("hidden");
    document.getElementById("btn-pay-now").disabled = false;
    document.getElementById("pay-spinner").classList.add("hidden");
}

function setupPaymentHandlers() {
    const cardNum = document.getElementById("card-num");
    const cardExp = document.getElementById("card-exp");
    
    // Card formatting input helper
    cardNum.addEventListener("input", (e) => {
        let v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        let matches = v.match(/\d{4,16}/g);
        let match = matches && matches[0] || '';
        let parts = [];

        for (let i=0, len=match.length; i<len; i+=4) {
            parts.push(match.substring(i, i+4));
        }

        if (parts.length > 0) {
            e.target.value = parts.join(' ');
        } else {
            e.target.value = v;
        }
    });

    cardExp.addEventListener("input", (e) => {
        let v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        if (v.length >= 2) {
            e.target.value = v.substring(0, 2) + '/' + v.substring(2, 4);
        } else {
            e.target.value = v;
        }
    });

    document.getElementById("payment-form").addEventListener("submit", (e) => {
        e.preventDefault();
        
        const payBtn = document.getElementById("btn-pay-now");
        const spinner = document.getElementById("pay-spinner");
        const text = payBtn.querySelector("span");

        // UI processing locks
        payBtn.disabled = true;
        spinner.classList.remove("hidden");
        text.innerText = "Processing Authorization...";

        setTimeout(() => {
            // Emulate backend save after 1.5s
            const applicants = JSON.parse(localStorage.getItem("apex_applicants"));
            const index = applicants.findIndex(app => app.id === State.user.regId);
            
            if (index !== -1) {
                const targetRecord = applicants[index];
                targetRecord.status = "Enrolled";
                
                const today = new Date().toISOString().split("T")[0];
                targetRecord.datePaid = today;
                
                targetRecord.notifications.push({
                    id: `pay-${Date.now()}`,
                    title: "Registration Seat Secured",
                    desc: "Tuition check confirmed. Your seat has been locked and class schedule details will be sent over email.",
                    time: "Just now"
                });

                applicants[index] = targetRecord;
                localStorage.setItem("apex_applicants", JSON.stringify(applicants));
                State.applicants = applicants;
            }

            // Display success screens
            spinner.classList.add("hidden");
            text.innerText = "Payment Successful";
            
            const successPanel = document.getElementById("pay-status-message");
            successPanel.classList.remove("hidden");
            successPanel.innerHTML = `
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><polyline points="16 9 11 14 8 11"></polyline></svg>
                <h3>Seat Allotment Confirmed</h3>
                <p>Transaction ID: TXN_${Math.floor(100000 + Math.random() * 900000)}</p>
                <p style="font-size: 0.85rem; color: var(--text-muted);">Amount: $150.00 Authorized & Charged.</p>
                <button class="btn btn-primary" id="btn-pay-success-ok" style="margin-top: 12px;">Go To Dashboard</button>
            `;
            
            document.getElementById("btn-pay-success-ok").addEventListener("click", () => {
                navigateToSubView("student", "dashboard");
            });

            showToast("Payment Authorized! You are now enrolled.", "success");
        }, 1800);
    });
}

// ==========================================================================
// REGISTRAR ADMINISTRATIVE PORTAL FUNCTIONS
// ==========================================================================
function renderAdminDashboardStats() {
    const list = State.applicants;
    
    const total = list.length;
    const verified = list.filter(a => a.status === "Verified" || a.status === "Approved" || a.status === "Enrolled").length;
    const enrolled = list.filter(a => a.status === "Enrolled").length;
    const fees = enrolled * 150; // each student pays $150 for enrollment seat lock

    // Render numbers
    document.getElementById("admin-stat-total").innerText = total;
    document.getElementById("admin-stat-verified").innerText = verified;
    document.getElementById("admin-stat-approved").innerText = enrolled;
    document.getElementById("admin-stat-fees").innerText = `$${fees.toLocaleString()}`;

    // Render visual graphics (SVGs)
    drawAdminCharts(list);
}

function drawAdminCharts(list) {
    // Chart 1: Applicants by Stream (SVG Bar Chart)
    const streamContainer = document.getElementById("stream-chart-container");
    
    // Group totals
    const streams = { Engineering: 0, Management: 0, Design: 0, Science: 0 };
    list.forEach(app => {
        if (app.department && streams[app.department] !== undefined) {
            streams[app.department]++;
        }
    });

    const maxVal = Math.max(...Object.values(streams), 1);
    
    let svgBars = "";
    let i = 0;
    const colors = ["#6366f1", "#a855f7", "#3b82f6", "#f59e0b"];
    
    for (const [stream, count] of Object.entries(streams)) {
        const height = (count / maxVal) * 120;
        const y = 140 - height;
        const x = 30 + (i * 70);
        
        svgBars += `
            <!-- Bar -->
            <rect x="${x}" y="${y}" width="40" height="${height}" rx="4" fill="${colors[i]}" />
            <!-- Bar Count Label -->
            <text x="${x + 20}" y="${y - 8}" font-family="Inter" font-size="11" font-weight="700" fill="var(--text-main)" text-anchor="middle">${count}</text>
            <!-- Bar Label Axis -->
            <text x="${x + 20}" y="156" font-family="Inter" font-size="10" fill="var(--text-muted)" text-anchor="middle">${stream.substring(0, 5)}..</text>
        `;
        i++;
    }

    streamContainer.innerHTML = `
        <svg width="300" height="180" viewBox="0 0 300 180" style="display: block; margin: auto;">
            <!-- Grid Lines -->
            <line x1="20" y1="140" x2="280" y2="140" stroke="var(--border-color)" stroke-width="1.5" />
            <line x1="20" y1="80" x2="280" y2="80" stroke="var(--border-color)" stroke-dasharray="4" stroke-width="1" />
            <line x1="20" y1="20" x2="280" y2="20" stroke="var(--border-color)" stroke-dasharray="4" stroke-width="1" />
            ${svgBars}
        </svg>
    `;

    // Chart 2: Pipeline tracker (SVG Funnel Flow representation)
    const pipeContainer = document.getElementById("pipeline-chart-container");
    const submitted = list.length;
    const verifiedCheck = list.filter(a => a.status !== "Submitted" && a.status !== "Rejected").length;
    const approvedCheck = list.filter(a => a.status === "Approved" || a.status === "Enrolled").length;
    const enrolledCheck = list.filter(a => a.status === "Enrolled").length;

    // Funnel visual drawing
    pipeContainer.innerHTML = `
        <div style="display: flex; flex-direction: column; gap: 12px; width: 100%; max-width: 280px; font-size: 0.85rem;">
            <div>
                <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                    <span>1. Applied Total</span>
                    <strong>${submitted}</strong>
                </div>
                <div style="background-color: var(--border-color); height: 12px; border-radius: 6px; overflow:hidden;">
                    <div style="width: 100%; height:100%; background: linear-gradient(to right, #6366f1, #a855f7);"></div>
                </div>
            </div>
            <div>
                <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                    <span>2. Scrutinized & Verified</span>
                    <strong>${verifiedCheck}</strong>
                </div>
                <div style="background-color: var(--border-color); height: 12px; border-radius: 6px; overflow:hidden;">
                    <div style="width: ${(verifiedCheck/Math.max(submitted, 1))*100}%; height:100%; background: #3b82f6;"></div>
                </div>
            </div>
            <div>
                <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                    <span>3. Approved Decisions</span>
                    <strong>${approvedCheck}</strong>
                </div>
                <div style="background-color: var(--border-color); height: 12px; border-radius: 6px; overflow:hidden;">
                    <div style="width: ${(approvedCheck/Math.max(submitted, 1))*100}%; height:100%; background: #10b981;"></div>
                </div>
            </div>
            <div>
                <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                    <span>4. Fee Paid & Enrolled</span>
                    <strong>${enrolledCheck}</strong>
                </div>
                <div style="background-color: var(--border-color); height: 12px; border-radius: 6px; overflow:hidden;">
                    <div style="width: ${(enrolledCheck/Math.max(submitted, 1))*100}%; height:100%; background: #059669;"></div>
                </div>
            </div>
        </div>
    `;
}

function renderAdminRegistryTable() {
    const searchVal = document.getElementById("admin-search-input").value.toLowerCase();
    const streamFilter = document.getElementById("admin-filter-stream").value;
    const statusFilter = document.getElementById("admin-filter-status").value;

    const tbody = document.getElementById("admin-applicants-tbody");
    const emptyState = document.getElementById("admin-table-empty");

    // Filter candidate list
    const filtered = State.applicants.filter(app => {
        // Search text criteria
        const searchMatches = app.fullName.toLowerCase().includes(searchVal) || 
                              app.email.toLowerCase().includes(searchVal) || 
                              app.id.toLowerCase().includes(searchVal) || 
                              (app.course && app.course.toLowerCase().includes(searchVal));
        
        // Stream filter
        const streamMatches = streamFilter === "all" || app.department === streamFilter;
        
        // Status filter
        const statusMatches = statusFilter === "all" || app.status === statusFilter;

        // Display only applications that have been actually submitted (have a status assigned)
        return searchMatches && streamMatches && statusMatches && app.status;
    });

    if (filtered.length === 0) {
        tbody.innerHTML = "";
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
        tbody.innerHTML = filtered.map(app => `
            <tr>
                <td><strong>${app.id}</strong></td>
                <td>
                    <div class="applicant-primary-info">
                        <strong>${app.fullName}</strong>
                        <span>${app.email}</span>
                    </div>
                </td>
                <td>
                    <div class="applicant-primary-info">
                        <strong>${app.course}</strong>
                        <span>${app.department}</span>
                    </div>
                </td>
                <td>${app.score} (${app.scoreType})</td>
                <td><span class="status-pill ${app.status.toLowerCase()}">${app.status}</span></td>
                <td>
                    <button class="btn btn-secondary btn-sm btn-open-dossier" data-id="${app.id}">View Dossier</button>
                </td>
            </tr>
        `).join("");

        // Dossier trigger button events
        document.querySelectorAll(".btn-open-dossier").forEach(btn => {
            btn.addEventListener("click", () => {
                openAdminDrawer(btn.dataset.id);
            });
        });
    }
}

function openAdminDrawer(id) {
    const applicant = State.applicants.find(a => a.id === id);
    if (!applicant) return;
    
    State.activeReviewApplicant = applicant;
    
    const drawer = document.getElementById("admin-detail-drawer");
    const overlay = document.getElementById("admin-drawer-overlay");
    const bodyContent = document.getElementById("drawer-body-content");

    drawer.classList.remove("hidden");
    overlay.classList.remove("hidden");

    // Build Dossier panels inside Drawer
    let actionButtons = "";
    if (applicant.status === "Submitted") {
        actionButtons = `
            <button class="btn btn-primary" id="btn-act-verify">Verify Documents</button>
            <button class="btn btn-danger" id="btn-act-reject">Reject Application</button>
        `;
    } else if (applicant.status === "Verified") {
        actionButtons = `
            <button class="btn btn-success" id="btn-act-approve">Approve Admission</button>
            <button class="btn btn-danger" id="btn-act-reject">Reject Application</button>
        `;
    } else if (applicant.status === "Approved") {
        actionButtons = `
            <div class="payment-note-text" style="background-color:rgba(79, 70, 229,0.05); border-left-color:var(--primary); font-size:0.8rem; margin:0;">
                Seat lock pending. Awaiting student checkout of the initial registration fee ($150).
            </div>
            <button class="btn btn-danger" id="btn-act-reject">Revoke Approval (Reject)</button>
        `;
    } else if (applicant.status === "Enrolled") {
        actionButtons = `
            <div class="welcome-banner glass" style="margin:0; border-left:4px solid var(--success); background-color: rgba(16, 185, 129, 0.04); padding:12px; border-radius:var(--radius-sm);">
                <p style="font-weight:700; color:var(--success); font-size:0.8rem; margin-bottom:2px;">Candidate Successfully Enrolled</p>
                <p style="font-size:0.75rem; margin:0;">Receipt issued. Semester course syllabus auto-sent.</p>
            </div>
        `;
    } else if (applicant.status === "Rejected") {
        actionButtons = `
            <div class="payment-note-text" style="background-color:rgba(239, 68, 68,0.05); border-left-color:var(--danger); font-size:0.8rem; margin:0;">
                Application files did not satisfy registration requirements. Form is archived.
            </div>
            <button class="btn btn-secondary" id="btn-act-reconsider">Re-open & Scrutinize</button>
        `;
    }

    bodyContent.innerHTML = `
        <!-- Section 1: Core details -->
        <div class="drawer-section">
            <h4>Personal Details</h4>
            <div class="drawer-details-grid">
                <div class="detail-block"><span>Full Name</span><strong>${applicant.fullName}</strong></div>
                <div class="detail-block"><span>Email</span><strong>${applicant.email}</strong></div>
                <div class="detail-block"><span>Phone</span><strong>${applicant.phone || "-"}</strong></div>
                <div class="detail-block"><span>Guardian</span><strong>${applicant.guardianName || "-"}</strong></div>
                <div class="detail-block"><span>DOB</span><strong>${applicant.dob || "-"}</strong></div>
                <div class="detail-block"><span>Gender</span><strong>${applicant.gender || "-"}</strong></div>
            </div>
        </div>

        <!-- Section 2: Academics -->
        <div class="drawer-section">
            <h4>Academic Record</h4>
            <div class="drawer-details-grid">
                <div class="detail-block"><span>Institution Board</span><strong>${applicant.board}</strong></div>
                <div class="detail-block"><span>High School</span><strong>${applicant.school}</strong></div>
                <div class="detail-block"><span>Graduation Year</span><strong>${applicant.gradYear}</strong></div>
                <div class="detail-block"><span>Qualification Score</span><strong>${applicant.score} (${applicant.scoreType})</strong></div>
            </div>
        </div>

        <!-- Section 3: Course preference -->
        <div class="drawer-section">
            <h4>Preferred Stream Choice</h4>
            <div class="drawer-details-grid">
                <div class="detail-block"><span>Department</span><strong>${applicant.department}</strong></div>
                <div class="detail-block" style="grid-column: span 2; margin-top:8px;"><span>Program</span><strong>${applicant.course}</strong></div>
            </div>
        </div>

        <!-- Section 4: Attachments -->
        <div class="drawer-section">
            <h4>Uploaded Document Scans</h4>
            ${applicant.documents.map(doc => `
                <div class="drawer-file-link">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                    <span>${doc.name} (${doc.size})</span>
                    <button class="text-btn text-xs btn-mock-download" data-file-name="${doc.name}">Download</button>
                </div>
            `).join("")}
        </div>

        <!-- Section 5: Decisions Action drawer -->
        <div class="drawer-actions-container">
            <h4>Registrar Decisions Action</h4>
            ${actionButtons}
        </div>
    `;

    // Hook action drawer buttons
    hookAdminActionButtons(applicant.id);
}

function closeAdminDrawer() {
    document.getElementById("admin-detail-drawer").classList.add("hidden");
    document.getElementById("admin-drawer-overlay").classList.add("hidden");
    State.activeReviewApplicant = null;
}

function hookAdminActionButtons(applicantId) {
    // Download trigger
    document.querySelectorAll(".btn-mock-download").forEach(btn => {
        btn.addEventListener("click", () => {
            showToast(`Downloading file: ${btn.dataset.fileName} (Demo)`, "info");
        });
    });

    const verifyBtn = document.getElementById("btn-act-verify");
    const approveBtn = document.getElementById("btn-act-approve");
    const rejectBtn = document.getElementById("btn-act-reject");
    const reconsiderBtn = document.getElementById("btn-act-reconsider");

    if (verifyBtn) {
        verifyBtn.addEventListener("click", () => {
            updateApplicantStatus(applicantId, "Verified", "Documents Verified", "Registrar scrutinized and verified your academic certificate files.");
            closeAdminDrawer();
        });
    }

    if (approveBtn) {
        approveBtn.addEventListener("click", () => {
            updateApplicantStatus(applicantId, "Approved", "Admission Approved", "Congratulations! Your admission at Apex University is approved. Lock seat via registration payment.");
            closeAdminDrawer();
        });
    }

    if (rejectBtn) {
        rejectBtn.addEventListener("click", () => {
            updateApplicantStatus(applicantId, "Rejected", "Application Rejected", "Registrar has rejected the application as credentials didn't meet cut-offs.");
            closeAdminDrawer();
        });
    }

    if (reconsiderBtn) {
        reconsiderBtn.addEventListener("click", () => {
            updateApplicantStatus(applicantId, "Submitted", "Reopened for Scrutiny", "Your application is back in under review status by the Registrar desk.");
            closeAdminDrawer();
        });
    }
}

function updateApplicantStatus(id, newStatus, notifTitle, notifDesc) {
    const list = JSON.parse(localStorage.getItem("apex_applicants"));
    const idx = list.findIndex(a => a.id === id);
    
    if (idx !== -1) {
        const today = new Date().toISOString().split("T")[0];
        
        list[idx].status = newStatus;
        if (newStatus === "Verified") {
            list[idx].dateVerified = today;
        } else if (newStatus === "Approved") {
            list[idx].dateApproved = today;
        } else if (newStatus === "Submitted") {
            list[idx].dateVerified = "";
            list[idx].dateApproved = "";
        }
        
        // Push notification update
        list[idx].notifications.push({
            id: `not-${Date.now()}`,
            title: notifTitle,
            desc: notifDesc,
            time: "Just now"
        });

        localStorage.setItem("apex_applicants", JSON.stringify(list));
        State.applicants = list;
        
        showToast(`Applicant ${id} status updated to ${newStatus}.`, "success");
        
        // Auto refresh table & dashboard values
        renderAdminRegistryTable();
        renderAdminDashboardStats();
    }
}

function setupAdminFilters() {
    document.getElementById("admin-search-input").addEventListener("input", renderAdminRegistryTable);
    document.getElementById("admin-filter-stream").addEventListener("change", renderAdminRegistryTable);
    document.getElementById("admin-filter-status").addEventListener("change", renderAdminRegistryTable);
    
    document.getElementById("btn-close-drawer").addEventListener("click", closeAdminDrawer);
    document.getElementById("admin-drawer-overlay").addEventListener("click", closeAdminDrawer);
}

// ==========================================================================
// ROLE SWITCH / INITIALIZATIONS / EVENTS HOOKS
// ==========================================================================
function setupRoleSwitches() {
    // Top nav bar toggle role button
    const switchRoleBtn = document.getElementById("btn-view-toggle");
    
    switchRoleBtn.addEventListener("click", () => {
        if (!State.user) {
            openAuthModal("login");
            showToast("Authenticate first to switch dashboard profiles.", "warning");
            return;
        }

        if (State.user.role === "admin") {
            // Emulate student login context
            State.user = {
                email: "student@apex.edu",
                fullName: "Jane Doe",
                role: "student",
                regId: "AP26002" // default verified student
            };
            updateHeaderNavForUser();
            navigateToView("student");
            showToast("Demo Profile: Logged in as Candidate (Jane Doe)", "info");
        } else {
            // Emulate Admin login context
            State.user = {
                email: "admin@apex.edu",
                fullName: "Principal Registrar",
                role: "admin",
                regId: "STAFF01"
            };
            updateHeaderNavForUser();
            navigateToView("admin");
            showToast("Demo Profile: Logged in as Registrar Staff", "info");
        }
    });

    // Sidebar navigation buttons hook
    document.getElementById("menu-student-dash").addEventListener("click", () => navigateToSubView("student", "dashboard"));
    document.getElementById("menu-student-apply").addEventListener("click", () => navigateToSubView("student", "apply"));
    document.getElementById("menu-student-pay").addEventListener("click", () => navigateToSubView("student", "pay"));

    document.getElementById("menu-admin-dash").addEventListener("click", () => navigateToSubView("admin", "dashboard"));
    document.getElementById("menu-admin-review").addEventListener("click", () => navigateToSubView("admin", "review"));
    
    // Header dropdown quick buttons
    document.getElementById("btn-dropdown-dashboard").addEventListener("click", () => {
        if (State.user) {
            navigateToView("student");
        }
    });

    document.getElementById("btn-dropdown-admin").addEventListener("click", () => {
        if (State.user && State.user.role === "admin") {
            navigateToView("admin");
        }
    });

    // Landing Hero Call-to-actions hooks
    document.getElementById("hero-btn-apply").addEventListener("click", () => {
        if (!State.user) {
            openAuthModal("register");
        } else {
            navigateToView("student");
            navigateToSubView("student", "apply");
        }
    });

    document.getElementById("cta-btn-apply").addEventListener("click", () => {
        if (!State.user) {
            openAuthModal("register");
        } else {
            navigateToView("student");
            navigateToSubView("student", "apply");
        }
    });

    // Logo routing
    document.getElementById("nav-logo").addEventListener("click", (e) => {
        e.preventDefault();
        navigateToView("landing");
    });

    // Notification trigger toggle click inside portals
    const trigger = document.getElementById("top-bar-notifications-trigger");
    const dropdown = document.getElementById("notif-dropdown");
    const clearBtn = document.getElementById("btn-clear-notif");

    trigger.querySelector("button").addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("hidden");
    });

    document.addEventListener("click", (e) => {
        if (!trigger.contains(e.target)) {
            dropdown.classList.add("hidden");
        }
    });

    clearBtn.addEventListener("click", () => {
        if (!State.user) return;
        const list = JSON.parse(localStorage.getItem("apex_applicants"));
        const idx = list.findIndex(app => app.id === State.user.regId);
        if (idx !== -1) {
            list[idx].notifications = [];
            localStorage.setItem("apex_applicants", JSON.stringify(list));
            State.applicants = list;
            renderStudentDashboard();
            showToast("Notifications cleared.", "info");
        }
    });
}

// ==========================================================================
// PORTAL BOOTSTRAP INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Setup Theme switcher
    setupThemeToggler();
    
    // 2. Render static items on landing homepage (Grid courses, timelines, FAQs)
    renderLandingComponents();
    
    // 3. Bind authentication modal triggers
    setupAuthLogic();

    // 4. Bind wizard steps validation/submit & payment card behaviors
    setupWizardHandlers();
    setupPaymentHandlers();

    // 5. Setup admin desk panels searches & drawer triggers
    setupAdminFilters();

    // 6. Hook role switches & demo view triggers
    setupRoleSwitches();
    
    // 7. Route default homepage
    navigateToView("landing");
});
