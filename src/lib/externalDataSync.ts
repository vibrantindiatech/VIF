/**
 * CENTRALIZED DATA COLLECTION (NO-BACKEND)
 * -----------------------------------------
 * Sends nomination data to Google Sheet (SheetDB) + screenshot to Cloudinary.
 * Includes DUPLICATE PREVENTION — checks TransactionID before inserting.
 */

const GOOGLE_SHEET_API = "https://sheetdb.io/api/v1/ucdepsmabjedg";
const CLOUDINARY_URL = "https://api.cloudinary.com/v1_1/dlrovrxet/image/upload";
const CLOUDINARY_PRESET = "VIBRANT2026";

export const syncAllDataCentrally = async (submission: any) => {
    // ── STEP 1: Check for duplicate TransactionID ──────────────────────────
    try {
        const checkRes = await fetch(
            `${GOOGLE_SHEET_API}/search?TransactionID=${encodeURIComponent(submission.transactionId)}`
        );
        const existing = await checkRes.json();
        if (Array.isArray(existing) && existing.length > 0) {
            console.log("Duplicate detected — skipping insert for:", submission.transactionId);
            return; // ← Stop here. Data already exists.
        }
    } catch (err) {
        console.warn("Could not check for duplicates:", err);
        // Proceed anyway — better to have a rare duplicate than lose data
    }

    // ── STEP 2: Upload Screenshot to Cloudinary ────────────────────────────
    let screenshotUrl = "Local Storage Only";
    if (submission.paymentProof && !CLOUDINARY_URL.includes("YOUR_CLOUD_NAME")) {
        try {
            const formData = new FormData();
            formData.append("file", submission.paymentProof);
            formData.append("upload_preset", CLOUDINARY_PRESET);
            formData.append("folder", "Vibrant_India_Awards_Proofs");

            const res = await fetch(CLOUDINARY_URL, { method: "POST", body: formData });
            const cloudData = await res.json();
            screenshotUrl = cloudData.secure_url || "";
        } catch (err) {
            console.error("Cloudinary Upload Error:", err);
        }
    }

    // ── STEP 3: Insert New Row into SheetDB ───────────────────────────────
    try {
        const payload = {
            data: [{
                "Timestamp": new Date().toLocaleString("en-IN"),
                "Company": submission.companyName,
                "Name": submission.contactPerson,
                "Mobile": submission.mobile,
                "Email": submission.email,
                "City": submission.city,
                "GST": submission.gst || "N/A",
                "Awards": submission.selectedAwards.join(", "),
                "AwardsCount": submission.selectedAwards.length,
                "TransactionID": submission.transactionId,
                "ScreenshotURL": screenshotUrl,
                "Status": "Pending Verification",
            }]
        };

        const response = await fetch(GOOGLE_SHEET_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        if (response.ok) {
            console.log("✅ Nomination synced successfully to central sheet!");
        } else {
            console.error("SheetDB error:", await response.text());
        }
    } catch (error) {
        console.error("Sync Error:", error);
    }
};
