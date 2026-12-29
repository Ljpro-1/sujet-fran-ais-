import { auth, db } from "./firebase-config.js";
import { onAuthStateChanged } from
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, getDoc } from
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const LOGIN_PAGE = "index.html";

document.documentElement.style.visibility = "hidden";

function showPage() {
  clearTimeout(timeoutId);
  document.documentElement.style.visibility = "visible";
}

function deny() {
  clearTimeout(timeoutId);
  window.location.replace(LOGIN_PAGE);
}

// Si Firebase ne répond pas en 12 s, on redirige
const timeoutId = setTimeout(deny, 12000);

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    deny();
    return;
  }

  try {
    const [profileSnap, requestSnap] = await Promise.all([
      getDoc(doc(db, "users", user.uid)),
      getDoc(doc(db, "premiumRequests", user.uid))
    ]);

    const profile = profileSnap.exists() ? profileSnap.data() : {};
    const request = requestSnap.exists() ? requestSnap.data() : {};

    const isPremium =
      profile.accessPro === true ||
      request.status === "approved";

    if (isPremium) {
      showPage();
    } else {
      deny();
    }
  } catch (error) {
    console.error("Erreur de vérification Premium :", error);
    deny();
  }
});
