import { useState } from 'react';
import { Box, Button, CircularProgress, FormControl, TextField, Typography } from '@mui/material';
import api from '../services/api';

export default function ReplyForm() {
  const [recipient, setRecipient] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [reply, setReply] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setReply('');
    setLoading(true);
    try {
      const payload = {
        recipientEmail: recipient,
        subject,
        body
      };
      const res = await api.post('/reply', payload);
      // Expecting { reply: '...' } or similar
      const data = res.data;
      setReply(typeof data === 'string' ? data : (data.reply || JSON.stringify(data)));
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || 'Failed to generate reply');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mx: 1 }}>
      <FormControl fullWidth sx={{ mb: 2 }}>
        <TextField
          label="Recipient Email"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          required
        />
      </FormControl>

      <FormControl fullWidth sx={{ mb: 2 }}>
        <TextField
          label="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />
      </FormControl>

      <FormControl fullWidth sx={{ mb: 2 }}>
        <TextField
          label="Original Email Body"
          multiline
          rows={6}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />
      </FormControl>

      <Button type="submit" variant="contained" disabled={loading || !body || !recipient} fullWidth>
        {loading ? <CircularProgress size={20} /> : 'Generate Reply'}
      </Button>

      {error && (
        <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>
      )}

      {reply && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h6" gutterBottom>Generated Reply</Typography>
          <TextField fullWidth multiline rows={6} value={reply} inputProps={{ readOnly: true }} />
          <Button
            variant="outlined"
            sx={{ mt: 2 }}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(reply || '');
              } catch (err) {
                console.error('Clipboard failed', err);
                setError('Failed to copy to clipboard');
              }
            }}
          >
            Copy to Clipboard
          </Button>
        </Box>
      )}
    </Box>
  );
}
