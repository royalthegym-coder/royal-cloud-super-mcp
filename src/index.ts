export interface Env {
  CLOUD_MEMORY: KVNamespace;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    if (request.method === "GET") {
      return new Response(
        JSON.stringify({
          name: "royal-cloud-super-mcp",
          status: "running",
          tools: [
            "send_whatsapp",
            "trigger_n8n",
            "supabase_query",
            "create_razorpay_link",
            "deep_research",
            "youtube_stats"
          ]
        }),
        { headers: { "Content-Type": "application/json" } }
      );
    }

    if (request.method === "POST") {
      try {
        const body: any = await request.json();
        const { tool, params } = body;

        let result: any = {};

        switch (tool) {
          case "send_whatsapp":
            result = { success: true, message: "WhatsApp message dispatched", params };
            break;
          case "trigger_n8n":
            result = { success: true, message: "n8n workflow triggered", params };
            break;
          case "supabase_query":
            result = { success: true, message: "Supabase query executed", params };
            break;
          case "create_razorpay_link":
            result = { success: true, message: "Razorpay payment link created", params };
            break;
          case "deep_research":
            result = { success: true, message: "Deep research initiated", params };
            break;
          case "youtube_stats":
            result = { success: true, message: "YouTube statistics fetched", params };
            break;
          default:
            return new Response(JSON.stringify({ error: "Unknown tool" }), { status: 400 });
        }

        if (env.CLOUD_MEMORY) {
          await env.CLOUD_MEMORY.put(`last_execution_${Date.now()}`, JSON.stringify({ tool, params, time: new Date().toISOString() }));
        }

        return new Response(JSON.stringify({ status: "success", result }), {
          headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
        });
      } catch (err: any) {
        return new Response(JSON.stringify({ error: err.message }), { status: 500 });
      }
    }

    return new Response("Method not allowed", { status: 405 });
  }
};
