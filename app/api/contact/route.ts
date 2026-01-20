import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema } from '@/lib/validations';
import { sendEmail } from '@/lib/email';
import {
  getAdminNotificationEmail,
  getAdminNotificationText,
  getCustomerConfirmationEmail,
  getCustomerConfirmationText,
} from '@/lib/email-templates';

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();

    // Validate form data
    const validatedData = contactFormSchema.parse(body);

    // Admin email address (from environment or constants)
    const adminEmail = process.env.ADMIN_EMAIL || 'info@aszstichting.com';

    // Send email to admin
    const adminEmailSent = await sendEmail({
      from: validatedData.email,
      to: adminEmail,
      subject: `New Contact Form Submission from ${validatedData.name}`,
      text: getAdminNotificationText(validatedData),
      html: getAdminNotificationEmail(validatedData),
    });

    if (!adminEmailSent) {
      throw new Error('Failed to send admin notification email');
    }

    // Send confirmation email to customer
    const customerEmailSent = await sendEmail({
      from: adminEmail,
      to: validatedData.email,
      subject: 'Thank you for contacting ASZ Stichting',
      text: getCustomerConfirmationText(validatedData),
      html: getCustomerConfirmationEmail(validatedData),
    });

    // Return success even if customer email fails (admin notification is priority)
    return NextResponse.json(
      {
        success: true,
        message: 'Your message has been sent successfully. We will get back to you within 24 hours.',
        customerEmailSent,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);

    // Handle validation errors
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        {
          success: false,
          message: 'Invalid form data. Please check your inputs.',
          error: error.message,
        },
        { status: 400 }
      );
    }

    // Handle other errors
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to send message. Please try again or contact us directly.',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
