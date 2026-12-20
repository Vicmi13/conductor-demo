// Mock account service: GET /accounts/:id returns the account's name and plan.
import http from 'node:http';

const PORT = Number(process.env.PORT || 4002);
const ACCOUNTS = {
  '1': { id: '1', name: 'Ada Lovelace', plan: 'Premium' },
  '2': { id: '2', name: 'Alan Turing', plan: 'Basic' },
};

http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  const match = req.url.match(/^\/accounts\/(\w+)$/);
  const account = match && ACCOUNTS[match[1]];
  if (!account) {
    res.writeHead(404);
    return res.end(JSON.stringify({ error: 'not found' }));
  }
  res.end(JSON.stringify(account));
}).listen(PORT, () => console.log(`account-service on http://localhost:${PORT}`));
