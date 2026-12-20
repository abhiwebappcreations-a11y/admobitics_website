import { NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase";
import { siteConfig } from "@/config/site";

export async function GET() {
  const client = getServerSupabase();

  if (!client) {
    return NextResponse.json({
      stats: siteConfig.defaultStats,
      source: "config",
    });
  }

  try {
    const { data, error } = await client
      .from("site_stats")
      .select("total_screens, cities_covered, monthly_passenger_reach, active_mobility_partners, updated_at")
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error || !data) {
      return NextResponse.json({
        stats: siteConfig.defaultStats,
        source: "config",
      });
    }

    return NextResponse.json({
      stats: {
        totalScreens: Number(data.total_screens) || siteConfig.defaultStats.totalScreens,
        citiesCovered: Number(data.cities_covered) || siteConfig.defaultStats.citiesCovered,
        monthlyPassengerReach: Number(data.monthly_passenger_reach) || 0,
        activeMobilityPartners:
          Number(data.active_mobility_partners) || siteConfig.defaultStats.activeMobilityPartners,
        lastUpdated: data.updated_at,
      },
      source: "supabase",
    });
  } catch {
    return NextResponse.json({
      stats: siteConfig.defaultStats,
      source: "config",
    });
  }
}
