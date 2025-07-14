import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Valid email address is required' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const { data: existingSubscriber } = await supabase
      .from('email_subscribers')
      .select('email')
      .eq('email', email)
      .single();

    if (existingSubscriber) {
      return NextResponse.json(
        { error: 'Email already subscribed' },
        { status: 409 }
      );
    }

    // Insert new subscriber into Supabase
    const { data: subscriber, error: supabaseError } = await supabase
      .from('email_subscribers')
      .insert({
        email,
        source: 'scroll_modal',
        metadata: {
          user_agent: request.headers.get('user-agent'),
          timestamp: new Date().toISOString(),
        }
      })
      .select()
      .single();

    if (supabaseError) {
      console.error('Supabase error:', supabaseError);
      return NextResponse.json(
        { error: 'Failed to subscribe' },
        { status: 500 }
      );
    }

    // Send Supabase email confirmation (this will trigger Supabase auth email)
    const { error: authError } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${request.nextUrl.origin}/confirm-email`,
        data: {
          source: 'scroll_modal'
        }
      }
    });

    if (authError) {
      console.error('Supabase auth error:', authError);
      // Continue even if auth email fails, we'll still send the welcome email
    }

    // Send welcome email via Resend
    if (process.env.RESEND_API_KEY) {
      try {
        await resend.emails.send({
          from: 'welcome@tesseract.nexus',
          to: email,
          subject: '🎉 Welcome! Your Free Resources Are Here',
          html: generateWelcomeEmailHTML(),
        });
      } catch (resendError) {
        console.error('Resend error:', resendError);
        // Don't fail the request if email sending fails
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Successfully subscribed! Check your email for confirmation and resources.',
      subscriber
    });

  } catch (error) {
    console.error('Subscription error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function generateWelcomeEmailHTML(): string {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Welcome to Our Community!</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
          line-height: 1.6;
          color: #333;
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background-color: #f9fafb;
        }
        .container {
          background: white;
          border-radius: 12px;
          padding: 40px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
          text-align: center;
          margin-bottom: 30px;
        }
        .logo {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #da3229 0%, #e0392f 100%);
          border-radius: 16px;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 30px;
          color: white;
          font-weight: bold;
        }
        .title {
          font-size: 28px;
          font-weight: bold;
          color: #1f2937;
          margin: 0;
        }
        .subtitle {
          font-size: 16px;
          color: #6b7280;
          margin: 10px 0 0 0;
        }
        .content {
          margin: 30px 0;
        }
        .benefit {
          display: flex;
          align-items: center;
          margin: 15px 0;
          padding: 15px;
          background: #f3f4f6;
          border-radius: 8px;
        }
        .benefit-icon {
          width: 24px;
          height: 24px;
          background: #e0392f;
          border-radius: 50%;
          margin-right: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
        }
        .cta-button {
          display: inline-block;
          background: linear-gradient(135deg, #da3229 0%, #e0392f 100%);
          color: white;
          padding: 16px 32px;
          border-radius: 12px;
          text-decoration: none;
          font-weight: 600;
          text-align: center;
          margin: 20px 0;
        }
        .footer {
          text-align: center;
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #e5e7eb;
          font-size: 14px;
          color: #6b7280;
        }
        .links {
          margin: 20px 0;
        }
        .links a {
          color: #e0392f;
          text-decoration: none;
          margin: 0 10px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">T</div>
          <h1 class="title">Welcome to the Community! 🎉</h1>
          <p class="subtitle">Your free resources are ready</p>
        </div>

        <div class="content">
          <p>Hi there!</p>
          
          <p>Welcome to our developer community! We're excited to have you on board. As promised, here are your exclusive free resources:</p>

          <div class="benefit">
            <div class="benefit-icon">✨</div>
            <div>
              <strong>Free Automation Templates</strong><br>
              Ready-to-use n8n workflows for common business processes
            </div>
          </div>

          <div class="benefit">
            <div class="benefit-icon">🎓</div>
            <div>
              <strong>Exclusive Course Discounts</strong><br>
              Get 20% off all our premium automation courses
            </div>
          </div>

          <div class="benefit">
            <div class="benefit-icon">🚀</div>
            <div>
              <strong>Early Access Content</strong><br>
              Be the first to see new tutorials and advanced techniques
            </div>
          </div>

          <center>
            <a href="https://autoagentflow.com/" class="cta-button">
              Explore Auto Agent Flow →
            </a>
          </center>

          <p>You'll also receive weekly tips, tutorials, and updates about the latest in automation and AI development.</p>

          <div class="links">
            <a href="https://academy.tesseract.nexus/">AI Developer Academy</a> |
            <a href="https://autoagentflow.com/">Auto Agent Flow</a>
          </div>
        </div>

        <div class="footer">
          <p>Thanks for joining our community of 1000+ developers!</p>
          <p>If you have any questions, just reply to this email.</p>
          <p style="margin-top: 20px;">
            <a href="#" style="color: #6b7280; font-size: 12px;">Unsubscribe</a>
          </p>
        </div>
      </div>
    </body>
    </html>
  `;
}