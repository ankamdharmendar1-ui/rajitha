/**
 * Google Apps Script for Rajitha's Kitchen Orders Sheet
 *
 * Setup:
 * 1. Create a new Google Sheet (sheets.new)
 * 2. Go to Extensions -> Apps Script
 * 3. Paste this entire file and update NOTIFY_EMAIL & SHARED_SECRET
 * 4. Click Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL into Cloudflare -> GOOGLE_SHEET_WEBHOOK_URL
 */

const NOTIFY_EMAIL = "ankamdharmendar91@gmail.com";
const SHARED_SECRET = "change-this-to-a-secret-phrase";

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({
      ok: true,
      message: "Rajitha's Kitchen Order Sheet Webhook is active.",
    })
  ).setMimeType(ContentService.MimeType.JSON);
}

/**
 * Run this once inside Apps Script (select testEmailAndSheet -> Run)
 * to authorize Google Sheets + Gmail and verify you receive an email!
 */
function testEmailAndSheet() {
  const fakeEvent = {
    postData: {
      contents: JSON.stringify({
        secret: SHARED_SECRET,
        createdAt: new Date().toISOString(),
        orderId: "ORD-TEST-001",
        waybill: "TEST-AWB-123456",
        razorpayPaymentId: "pay_test_123456",
        paymentStatus: "paid",
        customerName: "Test Customer",
        customerEmail: NOTIFY_EMAIL,
        customerPhone: "9121560613",
        address: "Test Address Line 1, Test Landmark",
        city: "Hyderabad",
        state: "Telangana",
        pincode: "500092",
        items: "Demo Chocolate x1 (₹1)",
        totalWeightGrams: 50,
        subtotalInr: 1,
        shippingInr: 0,
        totalInr: 1,
      }),
    },
  };
  const res = doPost(fakeEvent);
  Logger.log(res.getContent());
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);

    if (SHARED_SECRET && data.secret !== SHARED_SECRET) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: "Unauthorized" })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheets()[0];

    // Add header row automatically if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Date & Time (IST)",
        "Order ID",
        "AWB (Tracking ID)",
        "Razorpay Payment ID",
        "Payment Status",
        "Customer Name",
        "Email",
        "Phone",
        "Address",
        "City",
        "State",
        "PIN Code",
        "Items Ordered",
        "Weight (g)",
        "Subtotal (INR)",
        "Shipping (INR)",
        "Total Paid (INR)",
      ]);
      sheet.getRange(1, 1, 1, 17).setFontWeight("bold");
    }

    const istDate = new Date(data.createdAt || Date.now()).toLocaleString(
      "en-IN",
      { timeZone: "Asia/Kolkata" }
    );

    sheet.appendRow([
      istDate,
      data.orderId,
      data.waybill,
      data.razorpayPaymentId,
      data.paymentStatus,
      data.customerName,
      data.customerEmail,
      data.customerPhone,
      data.address,
      data.city,
      data.state,
      data.pincode,
      data.items,
      data.totalWeightGrams,
      data.subtotalInr,
      data.shippingInr,
      data.totalInr,
    ]);

    // Send instant email alert to merchant with all order details & sheet link
    const subject =
      "New Order: " +
      data.orderId +
      " | ₹" +
      data.totalInr +
      " | " +
      data.customerName;

    const body =
      "New order received on Rajitha's Kitchen!\n\n" +
      "Order ID: " + data.orderId + "\n" +
      "Delhivery AWB: " + data.waybill + "\n" +
      "Razorpay Payment ID: " + data.razorpayPaymentId + "\n" +
      "Total Paid: ₹" + data.totalInr + " (Subtotal ₹" + data.subtotalInr + ", Shipping ₹" + data.shippingInr + ")\n\n" +
      "--- Customer Details ---\n" +
      "Name: " + data.customerName + "\n" +
      "Phone: " + data.customerPhone + "\n" +
      "Email: " + data.customerEmail + "\n" +
      "Address: " + data.address + "\n" +
      "City/State/PIN: " + data.city + ", " + data.state + " - " + data.pincode + "\n\n" +
      "--- Items ---\n" +
      data.items + "\n" +
      "Total Weight: " + data.totalWeightGrams + "g\n\n" +
      "View all orders in your Excel/Google Sheet:\n" +
      ss.getUrl();

    MailApp.sendEmail(NOTIFY_EMAIL, subject, body);

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
