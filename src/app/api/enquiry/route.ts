import { NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase";
import { siteConfig } from "@/config/site";

async function sendOptionalNotifications(type: string, summary: string, email?: string) {
  const resendKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.NOTIFICATION_EMAIL || siteConfig.contact.email;
  const notifyFrom = process.env.NOTIFICATION_FROM || "Admobitics Website <onboarding@resend.dev>";

  // Optional Email Notification via Resend (activate by setting RESEND_API_KEY in Vercel)
  if (resendKey) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: notifyFrom,
          to: [notifyTo],
          reply_to: email || undefined,
          subject: `[Admobitics Website] New ${type.toUpperCase()} Enquiry`,
          text: summary,
        }),
      });
    } catch (err) {
      console.error("Optional email notification failed:", err);
    }
  }

  // Optional WhatsApp / Slack / Automation Webhook (activate by setting NOTIFICATION_WEBHOOK_URL in Vercel)
  const webhookUrl = process.env.NOTIFICATION_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, summary, timestamp: new Date().toISOString() }),
      });
    } catch (err) {
      console.error("Optional webhook notification failed:", err);
    }
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, data } = body;

    if (!type || !data) {
      return NextResponse.json(
        { error: "Invalid payload. Missing enquiry type or data." },
        { status: 400 }
      );
    }

    const client = getServerSupabase();
    let tableName = "contact_enquiries";
    let payload: Record<string, string | number | null> = {};
    let notificationSummary = "";

    if (type === "advertiser") {
      tableName = "advertiser_enquiries";
      const extraNotes = [
        data.city ? `City: ${data.city}` : null,
        data.requirements ? `Requirements: ${data.requirements}` : null,
        data.additionalMessage?.trim() || data.additionalNotes?.trim() || null,
      ]
        .filter(Boolean)
        .join(" | ");

      payload = {
        business_name: data.companyName || data.businessName || "Unnamed Business",
        contact_person: data.fullName || data.contactPerson || "Not Provided",
        phone: data.phone || "",
        email: data.email || "",
        business_category: data.industry || data.businessCategory || "General",
        campaign_duration_days: parseInt(data.durationDays || "30", 10) || 30,
        desired_autos: parseInt(data.desiredAutos || "10", 10) || 10,
        preferred_locations: data.city || data.preferredLocations || null,
        is_creative_ready: data.isCreativeReady || "no",
        additional_notes: extraNotes || null,
        status: "New",
      };

      notificationSummary = [
        `New Advertiser Enquiry`,
        `Name: ${payload.contact_person}`,
        `Company: ${payload.business_name}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone}`,
        `Industry: ${payload.business_category}`,
        `City: ${payload.preferred_locations || "Not specified"}`,
        `Details: ${payload.additional_notes || "None"}`,
      ].join("\n");
    } else if (type === "driver") {
      tableName = "driver_enquiries";
      payload = {
        full_name: data.fullName || "Unnamed Partner",
        phone: data.phone || "",
        auto_reg_number: data.autoRegNumber || "Not Provided",
        operating_area: data.operatingArea || data.city || "",
        ownership_status: data.ownershipStatus || "owner-driver",
        daily_hours: data.dailyHours || "8-10",
        status: "New",
      };

      notificationSummary = [
        `New Driver Partner Enquiry`,
        `Name: ${payload.full_name}`,
        `Phone: ${payload.phone}`,
        `Vehicle No: ${payload.auto_reg_number}`,
        `Area/City: ${payload.operating_area}`,
      ].join("\n");
    } else if (type === "partner") {
      // Save business / franchise / strategic partnerships into contact_enquiries
      // so the existing Flutter Admin Dashboard displays them immediately without schema breakage.
      tableName = "contact_enquiries";
      const partnerDetails = [
        `Partnership Type: ${data.partnershipType || "Strategic Collaboration"}`,
        data.city ? `City: ${data.city}` : null,
        data.message ? `Message: ${data.message}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      payload = {
        name: data.fullName || "Unnamed Partner",
        organization: data.companyName || null,
        email: data.email || "",
        phone: data.phone || "",
        enquiry_type: `partner:${(data.partnershipType || "collaboration").toLowerCase().replace(/\s+/g, "-")}`,
        message: partnerDetails,
        status: "New",
      };

      notificationSummary = [
        `New Partnership Enquiry`,
        `Name: ${payload.name}`,
        `Company: ${payload.organization || "Individual"}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone}`,
        `${partnerDetails}`,
      ].join("\n");
    } else if (type === "career") {
      // Save career applications into contact_enquiries with enquiry_type = 'career'
      // so the existing Flutter Admin Dashboard displays them immediately.
      tableName = "contact_enquiries";
      const careerDetails = [
        `Role Applied: ${data.role || "General Application"}`,
        data.city ? `City: ${data.city}` : null,
        data.experience ? `Experience: ${data.experience}` : null,
        data.resumeUrl ? `Resume / Portfolio: ${data.resumeUrl}` : null,
        data.coverNote ? `Note: ${data.coverNote}` : null,
      ]
        .filter(Boolean)
        .join(" | ");

      payload = {
        name: data.fullName || "Applicant",
        organization: data.currentCompany || null,
        email: data.email || "",
        phone: data.phone || "",
        enquiry_type: "career",
        message: careerDetails,
        status: "New",
      };

      notificationSummary = [
        `New Career Application`,
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone}`,
        `${careerDetails}`,
      ].join("\n");
    } else {
      tableName = "contact_enquiries";
      payload = {
        name: data.name || data.fullName || "Anonymous",
        organization: data.organization || data.companyName || null,
        email: data.email || "",
        phone: data.phone || "",
        enquiry_type: data.enquiryType || "general",
        message: data.message || "",
        status: "New",
      };

      notificationSummary = [
        `New Contact Enquiry (${payload.enquiry_type})`,
        `Name: ${payload.name}`,
        `Organization: ${payload.organization || "N/A"}`,
        `Email: ${payload.email}`,
        `Phone: ${payload.phone}`,
        `Message: ${payload.message}`,
      ].join("\n");
    }

    if (client) {
      const { error } = await client.from(tableName).insert([payload]);

      if (error) {
        console.error("Supabase insert error:", {
          table: tableName,
          message: error.message,
          code: error.code,
        });
        return NextResponse.json(
          {
            error: "Database error saving enquiry.",
            details: error.message,
            code: error.code,
          },
          { status: 500 }
        );
      }

      // Trigger optional email/webhook notifications asynchronously (best effort)
      await sendOptionalNotifications(type, notificationSummary, data.email);

      return NextResponse.json({
        success: true,
        message: "Enquiry received and saved successfully.",
      });
    }

    // Fallback mode when Supabase env vars are missing locally
    console.log(`[LEAD RECEIVED (${type.toUpperCase()})]:\n${notificationSummary}`);
    await sendOptionalNotifications(type, notificationSummary, data.email);

    return NextResponse.json({
      success: true,
      message: "Enquiry logged successfully.",
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("Enquiry API exception:", err);
    return NextResponse.json(
      { error: "Internal server error processing enquiry.", details: message },
      { status: 500 }
    );
  }
}
