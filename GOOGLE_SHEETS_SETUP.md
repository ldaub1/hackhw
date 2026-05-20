# Connect Registration to Google Sheets

Follow these steps to automatically send registration data to Google Sheets:

## Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com) and create a new spreadsheet
2. Name it "HackHW 2026 Registrations"
3. In the first row, add these headers (exactly as shown):

```
Timestamp | Full Name | Phone | Grade | Staying Overnight | Parent Email | Dietary Restrictions | Heard From | Programming Experience | Programming Classes | Team Status | Member 1 | Member 2 | Member 3 | Member 4 | Member 5 | Discord Username
```

## Step 2: Add Google Apps Script

1. In your Google Sheet, go to **Extensions → Apps Script**
2. Delete any code in the editor and paste this entire script:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    // Append the row
    sheet.appendRow([
      new Date().toLocaleString(),
      data.fullName || '',
      data.phoneNumber || '',
      data.grade || '',
      data.stayingOvernight || '',
      data.parentEmail || '',
      data.dietaryRestrictions || '',
      Array.isArray(data.heardFrom) ? data.heardFrom.join(', ') : data.heardFrom || '',
      data.programmingExperience || '',
      Array.isArray(data.programmingClasses) ? data.programmingClasses.join(', ') : data.programmingClasses || '',
      data.teamStatus || '',
      data.member1 || '',
      data.member2 || '',
      data.member3 || '',
      data.member4 || '',
      data.member5 || '',
      data.discordUsername || ''
    ]);
    
    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Test function - you can run this to verify the script works
function testDoPost() {
  var testData = {
    postData: {
      contents: JSON.stringify({
        fullName: "Test User",
        phoneNumber: "123-456-7890",
        grade: "10th",
        stayingOvernight: "Yes",
        parentEmail: "parent@test.com",
        dietaryRestrictions: "None",
        heardFrom: ["Friends", "Instagram"],
        programmingExperience: "I know a little bit.",
        programmingClasses: ["Intro to Programming I"],
        teamStatus: "Please find me a team",
        member1: "",
        member2: "",
        member3: "",
        member4: "",
        member5: "",
        discordUsername: "testuser#1234"
      })
    }
  };
  doPost(testData);
}
```

3. Click **Save** (Ctrl+S or Cmd+S)
4. Name the project "HackHW Registration Handler"

## Step 3: Deploy as Web App

1. Click **Deploy → New deployment**
2. Click the gear icon ⚙️ next to "Select type" and choose **Web app**
3. Configure:
   - Description: "HackHW Registration"
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**
5. Click **Authorize access** and follow the prompts to allow the script
6. **IMPORTANT:** Copy the Web app URL - it looks like:
   ```
   https://script.google.com/macros/s/XXXXXXXXX/exec
   ```

## Step 4: Add the URL to your website

1. Open `src/pages/Register.jsx`
2. Find this line near the top of the file:
   ```javascript
   const GOOGLE_SHEETS_URL = '' // Add your Google Apps Script URL here
   ```
3. Paste your Web app URL between the quotes:
   ```javascript
   const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec'
   ```

## Done! 🎉

Now every registration will:
1. Save to Firebase Firestore (as backup)
2. Automatically appear in your Google Sheet

## Troubleshooting

- **Data not appearing?** Make sure the Web app URL is correct and deployed with "Anyone" access
- **Need to update the script?** Go to Extensions → Apps Script, make changes, then Deploy → New deployment
- **Test the script:** Run the `testDoPost` function in Apps Script to add a test row
