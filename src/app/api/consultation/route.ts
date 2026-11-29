import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import PDFDocument, { registerStdFonts } from 'pdfkit';
import Helvetica from 'pdfkit/standard-fonts/Helvetica';
import HelveticaBold from 'pdfkit/standard-fonts/HelveticaBold';
import HelveticaOblique from 'pdfkit/standard-fonts/HelveticaOblique';
import HelveticaBoldOblique from 'pdfkit/standard-fonts/HelveticaBoldOblique';

registerStdFonts(Helvetica, HelveticaBold, HelveticaOblique, HelveticaBoldOblique);

export const runtime = 'nodejs';

interface ConsultationPayload {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  language?: string;
  consultationType: string;
  preferredDate: string;
  preferredTime: string;
  alternateDate?: string;
  alternateTime?: string;
  caseType: string;
  urgency?: string;
  description: string;
  hearAboutUs?: string;
}

const CASE_TYPES: Record<string, string> = {
  family: 'Family-Based Immigration',
  employment: 'Employment Visa',
  citizenship: 'Citizenship/Naturalization',
  asylum: 'Asylum/Humanitarian Relief',
  deportation: 'Deportation Defense',
  other: 'Other',
};

const URGENCY: Record<string, string> = {
  normal: 'Normal - No immediate deadline',
  soon: 'Soon - Within 1-3 months',
  urgent: 'Urgent - Within 1 month',
  emergency: 'Emergency - Immediate attention needed',
};

const CONSULTATION_TYPES: Record<string, string> = {
  'in-person': 'In-Person Consultation (Raleigh office)',
  phone: 'Phone Consultation',
  video: 'Video Consultation (Zoom)',
};

const HEAR_ABOUT: Record<string, string> = {
  google: 'Google Search',
  referral: 'Referral from friend/family',
  'social-media': 'Social Media',
  community: 'Community Organization',
  other: 'Other',
};

function label(map: Record<string, string>, key?: string) {
  return (key && map[key]) || key || '—';
}

function buildPdf(d: ConsultationPayload): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50, size: 'LETTER' });
    const chunks: Buffer[] = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const submitted = new Date().toLocaleString('en-US', { timeZone: 'America/New_York' });

    doc.fontSize(18).text('Consultation Request', { underline: true });
    doc.moveDown(0.3);
    doc.fontSize(10).fillColor('#555').text(`Submitted: ${submitted} ET`);
    doc.moveDown(1);
    doc.fillColor('#000');

    const section = (title: string) => {
      doc.moveDown(0.6).fontSize(13).text(title, { underline: true }).moveDown(0.3);
      doc.fontSize(11);
    };
    const field = (name: string, value?: string) => {
      doc.font('Helvetica-Bold').text(`${name}: `, { continued: true })
         .font('Helvetica').text(value || '—');
    };

    section('Personal Information');
    field('Name', `${d.firstName} ${d.lastName}`);
    field('Email', d.email);
    field('Phone', d.phone);
    field('Preferred Language', d.language === 'es' ? 'Spanish' : 'English');

    section('Consultation Details');
    field('Type', label(CONSULTATION_TYPES, d.consultationType));
    field('Preferred', `${d.preferredDate} at ${d.preferredTime}`);
    if (d.alternateDate || d.alternateTime) {
      field('Alternate', `${d.alternateDate || '—'} at ${d.alternateTime || '—'}`);
    }

    section('Case Information');
    field('Case Type', label(CASE_TYPES, d.caseType));
    field('Urgency', label(URGENCY, d.urgency));
    field('How They Heard About Us', label(HEAR_ABOUT, d.hearAboutUs));
    doc.moveDown(0.3);
    doc.font('Helvetica-Bold').text('Description:');
    doc.font('Helvetica').text(d.description || '—', { width: 500 });

    doc.end();
  });
}

export async function POST(req: Request) {
  let data: ConsultationPayload;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request body' }, { status: 400 });
  }

  const required: (keyof ConsultationPayload)[] = [
    'firstName', 'lastName', 'email', 'phone',
    'consultationType', 'preferredDate', 'preferredTime',
    'caseType', 'description',
  ];
  const missing = required.filter((k) => !data[k]);
  if (missing.length) {
    return NextResponse.json(
      { success: false, error: `Missing fields: ${missing.join(', ')}` },
      { status: 400 }
    );
  }

  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASSWORD, EMAIL_FROM, ATTORNEY_EMAIL } = process.env;
  if (!EMAIL_HOST || !EMAIL_USER || !EMAIL_PASSWORD) {
    console.error('Email service is not configured');
    return NextResponse.json({ success: false, error: 'Email service is not configured' }, { status: 500 });
  }

  try {
    const pdf = await buildPdf(data);
    const clientName = `${data.firstName} ${data.lastName}`;
    const transporter = nodemailer.createTransport({
      host: EMAIL_HOST,
      port: Number(EMAIL_PORT || 587),
      secure: Number(EMAIL_PORT) === 465,
      auth: { user: EMAIL_USER, pass: EMAIL_PASSWORD },
    });

    await transporter.sendMail({
      from: EMAIL_FROM || EMAIL_USER,
      to: ATTORNEY_EMAIL || 'blanca@blancacorrealaw.com',
      replyTo: data.email,
      subject: `New Consultation Request — ${clientName} (${label(CASE_TYPES, data.caseType)})`,
      text: [
        `New consultation request from ${clientName}`,
        '',
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Type: ${label(CONSULTATION_TYPES, data.consultationType)}`,
        `Preferred: ${data.preferredDate} at ${data.preferredTime}`,
        `Case: ${label(CASE_TYPES, data.caseType)}`,
        `Urgency: ${label(URGENCY, data.urgency)}`,
        '',
        'Full details in the attached PDF summary.',
      ].join('\n'),
      attachments: [
        {
          filename: `consultation-${data.lastName}-${data.firstName}.pdf`,
          content: pdf,
          contentType: 'application/pdf',
        },
      ],
    });

    return NextResponse.json({
      success: true,
      message: 'Your submission has been received. We will contact you shortly.',
    });
  } catch (error) {
    console.error('Consultation email failed:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send consultation request' },
      { status: 500 }
    );
  }
}
