This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.

# IMAGE UPLOAD MODULE

To manage all image assets used in the CMS, especially for WiFi Captive Portals. It provides a centralized UI to upload, browse, select, and organize images which are then pushed to the Captive Portal Server for public serving.

### 📈 Image Flow Diagram

```text
1. User Clicks "Add/Select Image"
             │
             ▼
 2. Image Manager Popup Opens (Gallery + Upload)
             │
 ┌───────────┼─────────────────────────────────────┐
 │           ▼                                     ▼
 │   a. Select Existing                     b. Upload New Image
 │       (from DB)                                │
 │           │                                     ▼
 │           ▼                             Upload via FTP to VM2
 │   Image Selected                               │
 └────────────┐                                   ▼
              ▼                          Save metadata to Postgres
      Return image URL                (filename, size, path, etc.)
       for portal form                          │
             │                                   ▼
             └────────► Attach to Portal Config (UI & DB)
```

#### TO Enable FTP server on local windows

💻 Option A: Setup Local FTP Server (Easiest for Windows)
🔧 Step-by-Step (Windows 10/11 Pro or Enterprise)
Enable IIS + FTP Features

Go to:
Control Panel → Programs → Turn Windows features on or off
✅ Check:
Internet Information Services (IIS)

FTP Server → FTP Service
Web Management Tools
Configure FTP Site:
Open IIS Manager
Right-click “Sites” → Add FTP Site

Name: VM2FTP,
Path: D:\vm2-images (or any folder you want to simulate VM2’s /portal/images)
Set IP: 127.0.0.1, Port: 2121 (avoid conflict with existing services)

Set FTP Authentication + Permissions
Enable Basic Auth
Allow access to specific user (YourWindowsUsername)
Grant Read/Write permissions on D:\vm2-images
Allow Firewall Access
Open Windows Firewall settings
Allow inbound rules for port 2121 (or whatever port you chose)

Test it
Open FileZilla or use terminal:
ftp 127.0.0.1 2121

#### FTP Setup On Simpra Office Servers

sudo dnf install nano -y


### Captive Portal
#### Config ( For Default Portal)
{"otp":{"otpLength":5,"rateLimitationOTP":{"enabled":true,"cooldownSeconds":60}},"txt":{"ar":{"title":"Simpra","getOtpBtnTxt":"Get OTP","failPageTitle":"Login Failed","secondaryTitle":"Login using SMS","cooldownMessage":"OTP has been requested. Please wait {seconds} seconds before trying again.","failePageBtnTxt":"Retry","msgAfterOTPSent":"Please check your mobile phone for OTP SMS.","otpAlertMessage":"Please check your mobile phone for OTP SMS.","successPageTitle":"Login Successful","userIdFieldTitle":"User Id","accessCodeBtnText":"Existing Security Code / Login via OTP","alertMsgUAEBlocked":"For UAE subscribers, we kindly request you to collect your authentication code from the KIOSK. We apologize for the inconvenience, which is due to a sudden increase in charges from UAE operators.","mobileNoFieldTitle":"Mobile No","passwordFieldTitle":"Password","otpFieldPlaceHolder":"Enter OTP","otpnConfirmationBtnTxt":"Enter","failePageDeaultErrorMsg":"Error Here","credentialsSubmitBTNTitle":"Login","errorMsgIfOTPFailedToSend":"OTP Failed to send try again.","errorEnterValidMobileNumer":"Enter Valid Mobile No."},"eng":{"title":"Simpra","getOtpBtnTxt":"Get OTP","failPageTitle":"Login Failed","secondaryTitle":"Login using SMS","cooldownMessage":"OTP has been requested. Please wait {seconds} seconds before trying again.","failePageBtnTxt":"Retry","msgAfterOTPSent":"Please check your mobile phone for OTP SMS.","otpAlertMessage":"Please check your mobile phone for OTP SMS.","successPageTitle":"Login Successful","userIdFieldTitle":"User Id","accessCodeBtnText":"Existing Security Code / Login via OTP","alertMsgUAEBlocked":"For UAE subscribers, we kindly request you to collect your authentication code from the KIOSK. We apologize for the inconvenience, which is due to a sudden increase in charges from UAE operators.","mobileNoFieldTitle":"Mobile No","passwordFieldTitle":"Password","otpFieldPlaceHolder":"Enter OTP","otpnConfirmationBtnTxt":"Enter","failePageDeaultErrorMsg":"Error Here","credentialsSubmitBTNTitle":"Login","errorMsgIfOTPFailedToSend":"OTP Failed to send try again.","errorEnterValidMobileNumer":"Enter Valid Mobile No."}},"uae":{"isBlocked":false},"cpId":"cmamega1300004p3s84clia7s","logo":"","bgType":"color","slider":{"touch":true,"height":"200px","images":[],"enabled":true,"interval":500},"bgColor":"","bgImage":"","favicon":"","authMethod":{"isOTP":false,"isAccessCode":false,"isCredentials":false},"sliderImages":null}
