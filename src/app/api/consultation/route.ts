import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import PDFDocument, { registerStdFonts } from 'pdfkit';
import Helvetica from 'pdfkit/standard-fonts/Helvetica';
import HelveticaBold from 'pdfkit/standard-fonts/HelveticaBold';
import HelveticaOblique from 'pdfkit/standard-fonts/HelveticaOblique';
import HelveticaBoldOblique from 'pdfkit/standard-fonts/HelveticaBoldOblique';
import { LOGO_PNG_BASE64 } from '@/lib/logo-data';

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

const ROSE = '#9a574d';
const ROSE_LIGHT = '#c4968f';
const ROSE_BG = '#fdf8f8';
const ROSE_BORDER = '#f5dcd9';
const INK = '#262626';
const MUTED = '#595959';
const URGENT_RED = '#b91c1c';

function buildPdf(d: ConsultationPayload): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50, size: 'LETTER' });
    const chunks: Buffer[] = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const pageW = doc.page.width;
    const left = 50;
    const contentW = pageW - left * 2;

    // Brand accent band across the top
    doc.rect(0, 0, pageW, 10).fill(ROSE);

    // Logo, centered
    let y = 36;
    try {
      const logo = Buffer.from(LOGO_PNG_BASE64, 'base64');
      const logoW = 110;
      const logoH = (logoW * 349) / 508;
      doc.image(logo, (pageW - logoW) / 2, y, { width: logoW });
      y += logoH + 8;
    } catch {
      y += 8;
    }

    doc
      .font('Helvetica-Bold')
      .fontSize(15)
      .fillColor(INK)
      .text('The Correa-Pilgram Firm, PLLC', left, y, { align: 'center', width: contentW });
    y = doc.y + 3;
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(MUTED)
      .text('Immigration Law  ·  9132 Wooden Road, Raleigh, NC 27617  ·  (919) 561-3670', left, y, {
        align: 'center',
        width: contentW,
      });
    y = doc.y + 14;

    // Rose divider
    doc.moveTo(left, y).lineTo(left + contentW, y).lineWidth(1).strokeColor(ROSE_LIGHT).stroke();
    y += 18;

    // Title
    doc.font('Helvetica-Bold').fontSize(19).fillColor(INK).text('New Consultation Request', left, y);
    y = doc.y + 12;

    // Highlight box: request type + submission date/time
    const submitted = new Date().toLocaleString('en-US', {
      timeZone: 'America/New_York',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
    });
    const boxH = 62;
    doc.roundedRect(left, y, contentW, boxH, 8).fillAndStroke(ROSE_BG, ROSE_BORDER);
    const colW = (contentW - 32) / 2;
    doc.font('Helvetica').fontSize(8).fillColor(MUTED).text('REQUEST TYPE', left + 16, y + 12);
    doc
      .font('Helvetica-Bold')
      .fontSize(12)
      .fillColor(ROSE)
      .text(label(CONSULTATION_TYPES, d.consultationType), left + 16, y + 25, { width: colW });
    doc.font('Helvetica').fontSize(8).fillColor(MUTED).text('SUBMITTED', left + 16 + colW + 16, y + 12);
    doc
      .font('Helvetica-Bold')
      .fontSize(12)
      .fillColor(INK)
      .text(submitted, left + 16 + colW + 16, y + 25, { width: colW });
    y += boxH + 22;

    const sectionTitle = (title: string) => {
      doc.font('Helvetica-Bold').fontSize(11).fillColor(ROSE).text(title.toUpperCase(), left, y);
      y = doc.y + 4;
      doc.moveTo(left, y).lineTo(left + contentW, y).lineWidth(0.75).strokeColor(ROSE_BORDER).stroke();
      y += 10;
    };

    const field = (name: string, value: string, valueColor = INK, bold = false) => {
      doc
        .font('Helvetica-Bold')
        .fontSize(10)
        .fillColor('#444444')
        .text(`${name}:  `, left + 10, y, { continued: true })
        .font(bold ? 'Helvetica-Bold' : 'Helvetica')
        .fillColor(valueColor)
        .text(value);
      y = doc.y + 5;
    };

    // Client Contact Information
    sectionTitle('Client Contact Information');
    field('Name', `${d.firstName} ${d.lastName}`);
    field('Email', d.email);
    field('Phone', d.phone);
    field('Preferred Language', d.language === 'es' ? 'Spanish' : 'English');
    field('Referred By', label(HEAR_ABOUT, d.hearAboutUs));
    y += 8;

    // Client Matter Details
    sectionTitle('Client Matter Details');
    field('Case Type', label(CASE_TYPES, d.caseType));
    const urgent = d.urgency === 'urgent' || d.urgency === 'emergency';
    field('Urgency', label(URGENCY, d.urgency), urgent ? URGENT_RED : INK, urgent);
    field('Consultation Type', label(CONSULTATION_TYPES, d.consultationType));
    field('Preferred', `${d.preferredDate} at ${d.preferredTime}`);
    field('Alternate', `${d.alternateDate || '—'} at ${d.alternateTime || '—'}`);
    y += 6;

    // Case description block
    doc.font('Helvetica-Bold').fontSize(10).fillColor('#444444').text('Case Description:', left + 10, y);
    y = doc.y + 5;
    const desc = d.description || '—';
    const descH = doc.font('Helvetica').fontSize(10).heightOfString(desc, { width: contentW - 36 });
    doc.roundedRect(left + 10, y, contentW - 20, descH + 18, 6).fillAndStroke('#fafafa', '#e8e8e8');
    doc.font('Helvetica').fontSize(10).fillColor(INK).text(desc, left + 20, y + 9, { width: contentW - 40 });
    y += descH + 18;

    // Footer
    doc
      .font('Helvetica')
      .fontSize(8)
      .fillColor(MUTED)
      .text('The Correa-Pilgram Firm, PLLC  ·  (919) 561-3670  ·  info@blancacorrealaw.com  ·  blancacorrealaw.com', left, 742, {
        align: 'center',
        width: contentW,
      });
    doc
      .fontSize(7)
      .text('This request was submitted through the firm website. Submission does not create an attorney-client relationship.', {
        align: 'center',
        width: contentW,
      });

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
