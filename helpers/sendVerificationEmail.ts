import { resend } from "@/lib/resend";
import VerificationEmail from "@/email/verificationEmail";
import { ApiResponce } from "@/types/ApiResponce";

// To send Verification Email we will create a fnx for it -->
export async function sendVerificationEmail(
  email: string,
  username: string,
  verifyCode: string,
): Promise<ApiResponce> {
  try {
    await resend.emails.send({
      from: "Acme <onboarding@resend.dev>",
      to: email,
      subject: "Mystry message | Verification Code",
      react: VerificationEmail({ username, otp: verifyCode }),
    });

    return { success: true, message: "Email Verification send successfully" };
  } catch (emailError) {
    console.error("Error Sending Verification Email", emailError);
    return { success: false, message: "Failed To send Verification Email" };
  }
}
