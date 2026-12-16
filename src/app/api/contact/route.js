import { NextResponse } from 'next/server';

const MAX_BODY_BYTES = 12_000;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;
const attempts = new Map();

function response(status, message) { return NextResponse.json({ status: status < 400 ? 'success' : 'error', message }, { status, headers: { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } }); }
function value(input, name, max = 0) { const raw = typeof input?.[name] === 'string' ? input[name].trim() : ''; return max ? raw.slice(0, max) : raw; }
function escapeHtml(input) { return input.replace(/[&<>'"]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]); }
function allowRequest(request) {
  const forwarded = request.headers.get('x-forwarded-for'); const ip = forwarded?.split(',')[0].trim() || 'unknown'; const now = Date.now();
  const recent = (attempts.get(ip) || []).filter((time) => time > now - WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) return false;
  recent.push(now); attempts.set(ip, recent); return true;
}

export async function POST(request) {
  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > MAX_BODY_BYTES) return response(413, 'Request is too large.');
  if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) return response(415, 'Unsupported content type.');
  if (!allowRequest(request)) return response(429, 'Too many requests. Please try again later.');
  let input;
  try { input = await request.json(); } catch { return response(400, 'Invalid request.'); }
  if (JSON.stringify(input).length > MAX_BODY_BYTES) return response(413, 'Request is too large.');
  if (value(input, 'website', 200)) return response(400, 'Unable to process this request.');
  const type = value(input, 'type', 20) === 'career' ? 'career' : 'project';
  const name = value(input, 'name', 100); const email = value(input, 'email', 254); const phone = value(input, 'phone', 40); const message = value(input, 'message', 5000);
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) return response(422, 'Please provide a valid name, email address, and message.');
  const rows = [['Name', name], ['Email', email], ['Phone', phone || 'Not provided']];
  if (type === 'career') rows.push(['Qualification', value(input, 'qualification', 200)], ['College / University', value(input, 'college', 200)], ['Internship track', value(input, 'internshipTrack', 100)], ['Portfolio / LinkedIn', value(input, 'linkedin', 300)]);
  else { const service = value(input, 'service', 100); if (!service) return response(422, 'Please select a service.'); rows.push(['Service', service], ['Budget', value(input, 'budget', 100) || 'Not specified']); }
  const recipient = process.env.CONTACT_EMAIL || 'solutions@quinova.tech';
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASSWORD) return response(503, 'Email delivery is not configured. Please email solutions@quinova.tech directly.');
  try {
    const nodemailer = (await import('nodemailer')).default;
    const transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: Number(process.env.SMTP_PORT || 587) === 465, auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD } });
    const html = `<h2>${escapeHtml(type === 'career' ? 'New career application' : 'New project request')}</h2><table>${rows.map(([label, item]) => `<tr><th align="left">${escapeHtml(label)}:</th><td>${escapeHtml(item)}</td></tr>`).join('')}<tr><th align="left">Message:</th><td>${escapeHtml(message).replace(/\n/g, '<br>')}</td></tr></table>`;
    await transporter.sendMail({ to: recipient, from: `Quinova Website <${process.env.SMTP_USER}>`, replyTo: email, subject: type === 'career' ? 'New career application' : 'New project request', html });
    return response(200, 'Thank you. Your message has been sent.');
  } catch (error) { console.error('Contact mail transport failed', { message: error instanceof Error ? error.message : 'unknown' }); return response(502, 'We could not send your message. Please email solutions@quinova.tech directly.'); }
}

export function GET() { return response(405, 'Method not allowed.'); }
