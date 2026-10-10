import { NextResponse } from 'next/server';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';
import { HumanMessage } from '@langchain/core/messages';

export async function POST(request: Request) {
  try {
    const { url } = await request.json();
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    const GEMINI_API_KEY = "AQ.Ab8RN6Ik3w1C0edI34354MJGQqQcGtqtEWf8gE7lcrBn6q72TA";

    // Try to fetch the website content (best-effort, many sites block this)
    let siteContent = '';
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000); // 8s timeout

      const siteRes = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        redirect: 'follow',
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      const html = await siteRes.text();

      siteContent = html
        .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/\s+/g, ' ')
        .trim()
        .substring(0, 25000);
    } catch {
      // Silently fail - Gemini will use Google Search grounding instead
      siteContent = '';
    }

    const hasContent = siteContent.length > 200;

    const promptText = hasContent
      ? `You are an expert website auditor preparing a pre-production review.

Website URL: ${url}

Extracted website content:
---
${siteContent}
---

Provide a genuine, detailed, constructive audit covering:

## 1. First Impressions & Messaging
- Is the value proposition clear within 5 seconds?
- Is the messaging compelling and professional?

## 2. SEO Analysis
- Title tags, meta descriptions, heading hierarchy
- Content quality and keyword usage

## 3. UX & Design
- Navigation clarity and user flow
- Call-to-action effectiveness

## 4. Content Quality
- Grammar, spelling, tone consistency
- Trust signals (testimonials, case studies)

## 5. Accessibility
- Semantic structure, readability

## 6. Production Readiness Score
- Give an overall score out of 100
- Top 3 things to fix before launch
- Top 3 things done well

Be honest and specific.`
      : `You are an expert website auditor. I need you to review this website: ${url}

Search the web for information about this website and provide a genuine, detailed audit.

Cover these areas:

## 1. First Impressions & Messaging
## 2. SEO Analysis
## 3. UX & Design
## 4. Content Quality
## 5. Accessibility
## 6. Production Readiness Score (out of 100)
- Top 3 things to fix before launch
- Top 3 things done well

Be honest. Do not fabricate details you don't know.`;

    // Initialize LangChain Gemini model
    const model = new ChatGoogleGenerativeAI({
      model: "gemini-3.6-flash",
      apiKey: GEMINI_API_KEY,
      temperature: 0.7,
      maxOutputTokens: 4096,
    });

    const message = new HumanMessage(promptText);
    const result = await model.invoke([message]);

    let review = '';
    if (typeof result.content === 'string') {
      review = result.content;
    } else if (Array.isArray(result.content)) {
      // LangChain returns content as an array of {type: 'text', text: '...'} objects
      review = result.content
        .filter((part: { type: string; text?: string }) => part.type === 'text')
        .map((part: { type: string; text?: string }) => part.text)
        .join('\n');
    } else {
      review = String(result.content);
    }

    if (!review || review.trim().length < 10) {
      throw new Error("Gemini returned an empty response. The website may not be accessible or the model could not generate a review.");
    }

    return NextResponse.json({ review });
  } catch (error: unknown) {
    console.error("Audit API Error:", error);

    const errorMessage = error instanceof Error ? error.message : "An unexpected error occurred.";

    // Provide a more user-friendly error for common issues
    if (errorMessage.includes('API_KEY_INVALID') || errorMessage.includes('authentication')) {
      return NextResponse.json({
        error: "Invalid Gemini API key. Please get a valid key from https://aistudio.google.com/app/apikey (it should start with 'AIza...')"
      }, { status: 401 });
    }

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
