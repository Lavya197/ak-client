// Route map: screenName -> file path
const routes = {
  "splash": "screens/splash.html",
  "login": "screens/login.html",
  "otp": "screens/otp.html",
  "onboarding-profile": "screens/onboarding-profile.html",
  "onboarding-address": "screens/onboarding-address.html",
  "onboarding-summary": "screens/onboarding-summary.html",
  "home": "screens/home.html",
  "post-job-category": "screens/post-job-category.html",
  "post-job-details": "screens/post-job-details.html",
  "post-job-location": "screens/post-job-location.html",
  "post-job-preview": "screens/post-job-preview.html",
  "post-job-posted": "screens/post-job-posted.html",
  "recommendations": "screens/recommendations.html",
  "labourer-profile": "screens/labourer-profile.html",
  "labourer-confirm": "screens/labourer-confirm.html",
  "job-status": "screens/job-status.html",
  "job-replacement-request": "screens/job-replacement-request.html",
  "job-replacement-progress": "screens/job-replacement-progress.html",
  "job-completion-summary": "screens/job-completion-summary.html",
  "job-approve": "screens/job-approve.html",
  "job-rate": "screens/job-rate.html",
  "payment-summary": "screens/payment-summary.html",
  "payment-digital": "screens/payment-digital.html",
  "payment-cash": "screens/payment-cash.html",
  "invoice": "screens/invoice.html",
  "job-history": "screens/job-history.html",
  "job-history-detail": "screens/job-history-detail.html",
  "notifications": "screens/notifications.html",
  "support": "screens/support.html",
  "complaint": "screens/complaint.html",
  "faqs": "screens/faqs.html",
  "profile": "screens/profile.html",
  "profile-edit": "screens/profile-edit.html",
  "addresses": "screens/addresses.html",
  "settings": "screens/settings.html"
};

async function loadScreen(screenName) {
  const app = document.getElementById("app");

  if (!routes[screenName]) {
    app.innerHTML = `<div class="screen active">
        <h2>Error</h2>
        <p>Screen "${screenName}" not found.</p>
        <a class="button" data-nav="home">Go Home</a>
      </div>`;
    attachNavigation();
    return;
  }

  const res = await fetch(routes[screenName]);
  const html = await res.text();
  app.innerHTML = html;
  attachNavigation();
}

function attachNavigation() {
  document.querySelectorAll("[data-nav]").forEach(el => {
    el.addEventListener("click", () => {
      const next = el.getAttribute("data-nav");
      loadScreen(next);
    });
  });

  // Drawer logic for screens that have it
  const menuBtn = document.getElementById("menuBtn");
  const drawer = document.getElementById("sideDrawer");
  const backdrop = document.getElementById("backdrop");

  if (menuBtn && drawer && backdrop) {
    menuBtn.addEventListener("click", () => {
      drawer.classList.add("open");
      backdrop.classList.add("show");
    });

    backdrop.addEventListener("click", () => {
      drawer.classList.remove("open");
      backdrop.classList.remove("show");
    });

    // drawer items already have data-nav so they are handled above
  }
}

// Start
loadScreen("splash");
