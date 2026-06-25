// Public tracking lookup. Validates order_number + email and returns order + history.
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { createClient } from 'npm:@supabase/supabase-js@2';

const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const admin = createClient(supabaseUrl, serviceKey);

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  try {
    const { order_number, email } = await req.json();
    if (!order_number || !email) {
      return new Response(JSON.stringify({ error: 'missing fields' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    const { data: order } = await admin
      .from('orders')
      .select('id, order_number, customer_name, product_type, quantity, status, estimated_total, created_at, email')
      .eq('order_number', String(order_number).trim())
      .maybeSingle();
    if (!order || order.email.toLowerCase() !== String(email).trim().toLowerCase()) {
      return new Response(JSON.stringify({ error: 'not_found' }), { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    const { data: history } = await admin
      .from('tracking_history')
      .select('status, note, created_at')
      .eq('order_id', order.id)
      .order('created_at', { ascending: true });
    const { email: _e, id: _i, ...publicOrder } = order as any;
    return new Response(JSON.stringify({ order: publicOrder, history: history ?? [] }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  }
});
