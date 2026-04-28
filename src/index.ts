export default {
	async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
		const userAgent = request.headers.get('User-Agent') || '';

		// Check if the request is coming from curl
		if (userAgent.toLowerCase().includes('curl')) {
			const cliPortfolio = `
====================================================
                  LUQMAN HADI
====================================================

 Hello there! Welcome to my terminal portfolio.

 > ROLE: Software Engineer
 > SKILLS: CI/CD, Cloudflare, Web Development
 > WEBSITE: https://luqmanhadi.com

 To see the full visual experience, open 
 https://luqmanhadi.com in your web browser.

====================================================
`;
			// Return the raw text
			return new Response(cliPortfolio, {
				headers: { 'Content-Type': 'text/plain; charset=utf-8' },
			});
		}

		// If it's not curl, fetch the normal website and return it
		// (This assumes your domain is already pointing to your host via Cloudflare)
		return fetch(request);
	},
};