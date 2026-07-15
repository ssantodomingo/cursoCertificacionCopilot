export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  try {
    const payload = req.body;

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return res.status(400).json({ error: 'Invalid JSON payload. Send an object.' });
    }

    // Example: echo back the received JSON payload.
    return res.status(200).json({ message: 'Payload received successfully.', data: payload });
  } catch (error) {
    return res.status(500).json({ error: 'Server error while parsing payload.' });
  }
}
