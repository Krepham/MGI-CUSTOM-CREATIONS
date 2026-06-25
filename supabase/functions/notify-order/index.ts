// Edge function: receive new order data and (optionally) trigger email/log.
// MVP: simply logs and returns ok. Replace with Resend/Lovable Emails to deliver to krepham001@gmail.com.
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const body = await req.json();
    console.log('NEW ORDER:', JSON.stringify(body));
    // TODO: integrate Lovable Emails / Resend to send to krepham001@gmail.com
    return new Response(JSON.stringify({ ok: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), {
      status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
