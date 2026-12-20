// Profile API: GET /profile/:id builds a profile from account-service.
// Demo issue A ("Show the plan badge on the profile") starts here:
// account-service already returns `plan`, but this API doesn't pass it on yet.
import http from 'node:http';

const PORT = Number(process.env.PORT || 4001);
const ACCOUNT_URL = process.env.ACCOUNT_URL || 'http://localhost:4002';

http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  const match = req.url.match(/^\/profile\/(\w+)$/);
  if (!match) {
    res.writeHead(404);
    return res.end(JSON.stringify({ error: 'not found' }));
  }
  try {
    const r = await fetch(`${ACCOUNT_URL}/accounts/${match[1]}`);
    if (!r.ok) {
      res.writeHead(r.status);
      return res.end(JSON.stringify({ error: 'account not found' }));
    }
    const account = await r.json();
    const initials = account.name.split(' ').map((p) => p[0]).join('');
    res.end(JSON.stringify({ id: account.id, name: account.name, initials, source: ACCOUNT_URL }));
  } catch {
    res.writeHead(502);
    res.end(JSON.stringify({ error: `account-service unreachable at ${ACCOUNT_URL}` }));
  }
}).listen(PORT, () => console.log(`profile-api on http://localhost:${PORT} -> account-service ${ACCOUNT_URL}`));
