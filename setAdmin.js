// setAdmin.js
const admin = require("firebase-admin");

// Load your Firebase service account key
// Make sure serviceAccountKey.json is in the same folder as this file
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const auth = admin.auth();

async function setAdmin() {
  const email = "admin@swiftbite.com"; // 👈 your admin email here

  try {
    // Get the user by email
    const user = await auth.getUserByEmail(email);

    // Set custom claim "admin: true"
    await auth.setCustomUserClaims(user.uid, { admin: true });

    console.log(`✅ Success! ${email} is now an Admin.`);

    console.log(
      "⚠️ IMPORTANT: Log out and log back in with this account in your web app so the new claims take effect."
    );
  } catch (error) {
    console.error("❌ Error setting admin:", error);
  }
}

setAdmin();
