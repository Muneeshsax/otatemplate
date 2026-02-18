# Google Ads Campaign Setup Guide for BookMyFlight.com

## Overview
This document provides a comprehensive guide to set up and run Google Ads campaigns for BookMyFlight.com to drive qualified traffic and bookings.

## Prerequisites
1. Google Ads account (https://ads.google.com)
2. Google Analytics 4 property set up
3. Conversion tracking implemented
4. Budget allocation ($500-$5000/month recommended for initial campaigns)

## Campaign Structure

### Campaign 1: Search Network - Flight Bookings (High Intent)
**Campaign Type:** Search Network
**Budget:** $50-100/day
**Bidding Strategy:** Maximize Conversions (initially) → Target CPA (after 30 conversions)

**Ad Groups:**
1. **Cheap Flights - Generic**
   - cheap flights
   - discount flights
   - affordable flights
   - flight deals
   - cheap airline tickets
   
2. **Route-Specific (High Value)**
   - cheap flights to [destination]
   - flights from [city] to [city]
   - [city] to [city] flights
   - best flight deals to [destination]

3. **Last Minute Flights**
   - last minute flights
   - cheap last minute flights
   - same day flights
   - urgent flight booking

**Ad Copy Examples:**

```
Headline 1: Book Cheap Flights Online | Up To 40% Off
Headline 2: 500+ Airlines | Best Price Guarantee
Headline 3: 24/7 Support | Instant Confirmation

Description 1: Find the lowest airfares on 500+ airlines. Best price guarantee. Book now and save big on your next trip!
Description 2: Expert travel agents available 24/7. Call +1-866-574-1247 for exclusive deals and instant booking.

Display URL: bookmyflight.com/FlightDeals
Final URL: https://bookmyflight.com/?utm_source=google&utm_medium=cpc&utm_campaign=search_flights
```

### Campaign 2: Display Network - Awareness & Remarketing
**Campaign Type:** Display Network
**Budget:** $20-40/day
**Bidding Strategy:** Target CPA

**Targeting:**
- Custom Intent Audiences (people searching for flights)
- In-Market Audiences: Travel > Air Travel
- Remarketing: Site visitors who didn't convert

**Ad Formats:**
- Responsive Display Ads
- Image Ads (various sizes)

### Campaign 3: Performance Max (Recommended)
**Campaign Type:** Performance Max
**Budget:** $75-150/day
**Goal:** Conversions (Phone Calls + Online Inquiries)

**Assets Required:**
- Images (landscape, square, portrait)
- Logos
- Headlines (5-15)
- Long headlines (1-5)
- Descriptions (2-5)
- Call-to-action
- Business name: BookMyFlight.com

## Conversion Tracking Setup

### 1. Primary Conversions:
- Phone calls (+1-866-574-1247)
- Search form submissions
- "Book Now" button clicks

### 2. Google Tag Manager Setup:

```html
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
<!-- End Google Tag Manager -->
```

### 3. Conversion Events to Track:

```javascript
// Phone Call Click
gtag('event', 'conversion', {
  'send_to': 'AW-XXXXXXXXX/XXXXXXXXXXXXX',
  'value': 1.0,
  'currency': 'USD'
});

// Flight Search
gtag('event', 'conversion', {
  'send_to': 'AW-XXXXXXXXX/XXXXXXXXXXXXX',
  'value': 0.5,
  'currency': 'USD'
});

// Book Now Click
gtag('event', 'conversion', {
  'send_to': 'AW-XXXXXXXXX/XXXXXXXXXXXXX',
  'value': 2.0,
  'currency': 'USD'
});
```

## Keyword Strategy

### High-Priority Keywords (Exact & Phrase Match):
- [cheap flights]
- [book flights online]
- [discount airline tickets]
- [flight booking]
- [cheap airfare]
- [last minute flights]

### Long-Tail Keywords (Broad Match Modifier):
- cheap flights to [destination city]
- flights from [origin] to [destination]
- best flight deals [month/season]
- round trip flights cheap

### Negative Keywords:
- free
- job
- career
- pilot
- training
- school
- game
- simulator

## Budget Allocation (Monthly $3000 Example)

| Campaign Type | Budget | % of Total |
|--------------|--------|------------|
| Search - Brand | $300 | 10% |
| Search - Generic | $1200 | 40% |
| Search - Route Specific | $600 | 20% |
| Display - Remarketing | $300 | 10% |
| Performance Max | $600 | 20% |

## Key Performance Indicators (KPIs)

### Success Metrics:
- Target CPA: $15-25
- Conversion Rate: 3-5%
- Phone Call Duration: >60 seconds
- Quality Score: 7+
- CTR: >4%

### Tracking Metrics:
- Impressions
- Clicks
- CTR (Click-Through Rate)
- CPC (Cost Per Click)
- Conversions
- CPA (Cost Per Acquisition)
- Conversion Value
- ROAS (Return on Ad Spend)

## Ad Extensions to Enable

1. **Call Extension:** +1-866-574-1247
2. **Sitelink Extensions:**
   - Cheap Flights → /search
   - My Bookings → /bookings
   - Customer Support → /support
   - Flight Deals → /#deals

3. **Callout Extensions:**
   - 24/7 Customer Support
   - Best Price Guarantee
   - 500+ Airlines
   - Instant Confirmation
   - No Hidden Fees

4. **Structured Snippets:**
   - Service Types: Round Trip, One Way, Multi-City
   - Airlines: United, Delta, American, Southwest, and more
   - Destinations: New York, Los Angeles, Miami, Las Vegas, etc.

5. **Location Extension:** (if physical office)

## A/B Testing Plan

### Test 1: Headlines
- Variant A: "Book Cheap Flights Online | Save Up To 40%"
- Variant B: "Cheapest Flights Guaranteed | 500+ Airlines"
- Variant C: "Flight Deals You Can't Miss | Book Now"

### Test 2: Call-to-Action
- Variant A: "Search Flights Now"
- Variant B: "Call for Best Deals"
- Variant C: "Book Your Flight Today"

### Test 3: Landing Pages
- Variant A: Homepage with search form
- Variant B: Dedicated landing page with phone CTA
- Variant C: Search results page with pre-filled destinations

## Monthly Optimization Checklist

- [ ] Review Search Terms Report (weekly)
- [ ] Add negative keywords
- [ ] Pause underperforming ads
- [ ] Test new ad copy
- [ ] Adjust bids based on performance
- [ ] Review Quality Scores
- [ ] Update ad extensions
- [ ] Check mobile performance
- [ ] Review conversion data
- [ ] Optimize landing pages
- [ ] Competitor analysis
- [ ] Budget reallocation

## Implementation Steps

### Week 1: Foundation
1. Set up Google Ads account
2. Install Google Tag Manager
3. Configure conversion tracking
4. Set up Google Analytics 4
5. Link all accounts

### Week 2: Campaign Creation
1. Create campaign structure
2. Write ad copy (20+ variants)
3. Research and add keywords (200+ keywords)
4. Set up ad extensions
5. Configure bid strategies

### Week 3: Launch & Monitor
1. Launch campaigns with 20% of full budget
2. Monitor hourly for first 3 days
3. Make quick adjustments
4. Document learnings

### Week 4: Optimization
1. Review performance data
2. Scale winning campaigns
3. Pause poor performers
4. Increase budget gradually

## Advanced Strategies

### Dynamic Keyword Insertion
```
Headline: {KeyWord:Cheap Flights} | Save Up To 40%
```

### Remarketing Audiences
1. All website visitors (past 30 days)
2. Search page visitors (past 14 days)
3. Cart abandoners (past 7 days)
4. Past customers (past 90 days) - exclusion list

### Geo-Targeting Strategy
- Target: United States (all)
- Bid adjustments:
  - Major metro areas: +20%
  - High-income areas: +30%
  - Mobile devices: +15%

## Compliance & Best Practices

1. **Ad Policy Compliance:**
   - No misleading pricing claims
   - Clear disclosure of terms
   - Accurate business information
   - Follow Google's travel ads policies

2. **Landing Page Requirements:**
   - Page load time < 3 seconds
   - Mobile-friendly design
   - Clear call-to-action
   - Contact information visible
   - Secure (HTTPS)

3. **Data Privacy:**
   - GDPR compliance
   - Cookie consent
   - Privacy policy link
   - Data retention policy

## Support Resources

- Google Ads Help: https://support.google.com/google-ads
- Google Ads Community: https://support.google.com/google-ads/community
- Google Skillshop (Free Training): https://skillshop.withgoogle.com
- Google Ads Phone Support: 1-866-246-6453

## Next Steps

1. Create Google Ads account
2. Implement conversion tracking code on website
3. Set up first campaign using templates above
4. Monitor and optimize daily for first 2 weeks
5. Scale successful campaigns

---

**Note:** This is a comprehensive guide. Start with 1-2 campaigns and scale based on performance. Always test and optimize continuously.

**Budget Recommendation:** Start with $1000-$1500/month minimum for meaningful data. Scale to $5000-$10000/month once profitable campaigns are identified.
