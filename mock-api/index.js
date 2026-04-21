const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

const testResults = {
  'spring-webflux-todo': { component: 'spring-webflux-todo', passed: 42, failed: 3, total: 45 },
  'nim-trie': { component: 'nim-trie', passed: 18, failed: 0, total: 18 },
  'github-actions-sandbox': { component: 'github-actions-sandbox', passed: 7, failed: 2, total: 9 },
};

app.get('/test-results/:componentName', (req, res) => {
  const result = testResults[req.params.componentName];
  if (!result) {
    return res.status(404).json({ error: 'No test results found' });
  }
  res.json(result);
});

app.listen(7008, () => {
  console.log('Mock API running on http://localhost:7008');
});
