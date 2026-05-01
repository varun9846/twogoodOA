// Default Config for new Captive Portals
export const defaultCPConfig = {
    logo: null,
    bgType: "color",
    bgColor: "#0f172a",
    bgImage: null,
    favicon: null,
    uae: {
        isBlocked: true
    },
    authMethod: {
        isOTP: true,
        isAccessCode: false,
        isCredentials: false
    },
    otp: {
        otpLength: 6,
        rateLimitationOTP: {
            enabled: true,
            cooldownSeconds: 60
        }
    },
    slider: {
        touch: true,
        height: "200px",
        images: [],
        enabled: true,
        interval: 700
    },
    txt: {
        ar: {
            title: "مرحبا بك في واي فاي العام",
            getOtpBtnTxt: "احصل على OTP",
            failPageTitle: "فشل تسجيل الدخول",
            secondaryTitle: "تسجيل الدخول للمتابعة",
            cooldownMessage: "يرجى الانتظار {seconds} ثانية قبل المحاولة مرة أخرى.",
            failPageBtnTxt: "إعادة المحاولة",
            msgAfterOTPSent: "تم إرسال OTP بنجاح.",
            otpAlertMessage: "يرجى التحقق من هاتفك للحصول على OTP.",
            successPageTitle: "تم تسجيل الدخول بنجاح",
            userIdFieldTitle: "معرف المستخدم",
            accessCodeBtnText: "استخدام كود الوصول",
            alertMsgUAEBlocked: "بالنسبة لمشتركي الإمارات، يرجى استخدام الكشك.",
            mobileNoFieldTitle: "رقم الجوال",
            passwordFieldTitle: "كلمة المرور",
            otpFieldPlaceHolder: "أدخل OTP",
            otpnConfirmationBtnTxt: "تحقق من OTP",
            failePageDeaultErrorMsg: "حدث خطأ. يرجى المحاولة مرة أخرى.",
            credentialsSubmitBTNTitle: "تسجيل الدخول",
            errorMsgIfOTPFailedToSend: "فشل في إرسال OTP. يرجى المحاولة مرة أخرى.",
            errorEnterValidMobileNumer: "يرجى إدخال رقم جوال صحيح."
        },
        eng: {
            title: "Welcome to Public WiFi",
            getOtpBtnTxt: "Get OTP",
            failPageTitle: "Login Failed",
            secondaryTitle: "Login to continue",
            cooldownMessage: "Please wait {seconds} seconds before trying again.",
            failePageBtnTxt: "Retry",
            msgAfterOTPSent: "OTP has been sent successfully.",
            otpAlertMessage: "Please check your mobile for OTP.",
            successPageTitle: "Login Successful",
            userIdFieldTitle: "User ID",
            accessCodeBtnText: "Use Access Code",
            alertMsgUAEBlocked: "For UAE subscribers, please use the KIOSK.",
            mobileNoFieldTitle: "Mobile Number",
            passwordFieldTitle: "Password",
            otpFieldPlaceHolder: "Enter OTP",
            otpnConfirmationBtnTxt: "Verify OTP",
            failePageDeaultErrorMsg: "Something went wrong.Please try again.",
            credentialsSubmitBTNTitle: "Login",
            errorMsgIfOTPFailedToSend: "Failed to send OTP.Please try again.",
            errorEnterValidMobileNumer: "Please enter a valid mobile number."
        }
    },
    
    plan: null,  
    btnColor: "#3b82f6",   
    sliderImages: null,
    btnTexttColor: "#ffffff"
} as const;