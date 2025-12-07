# Customization Checklist

Use this checklist to customize your Polymarket Forecast Lab landing page.

## 🔧 Configuration

- [ ] **Update Podia Checkout URL**
  - Location: `src/app/page.tsx` (top of file)
  - Find: `const PODIA_CHECKOUT_URL = "https://your-podia-checkout-url.com";`
  - Replace with your actual Podia checkout URL

## 💰 Pricing

- [ ] **Update Price**
  - Location: `src/app/page.tsx` → Pricing Card section
  - Search for: `$39`
  - Update to your actual price

## 📊 Metrics Strip

- [ ] **Update Metric Values**
  - Location: `src/app/page.tsx` → Metrics Strip section
  - Current values:
    - "500+" Active Forecasters
    - "85%" Success Rate
    - "$2.5M+" Total Volume
    - "4.9/5" Student Rating
  - Update with your actual metrics

## 🎯 Hero Section

- [ ] **Update Headline**
  - Location: `src/app/page.tsx` → Hero Section
  - Current: "Master the art of prediction markets forecasting"
  - Customize the 3-line headline

- [ ] **Update Subheading**
  - Location: `src/app/page.tsx` → Hero Section
  - Current description about the program
  - Update with your unique value proposition

## 📚 Content Sections

- [ ] **"What this is" Section**
  - Location: `src/app/page.tsx` → What This Is section
  - Update the description paragraph

- [ ] **"How it works" Steps**
  - Location: `src/app/page.tsx` → How It Works section
  - 4 StepCard components - update titles and descriptions

- [ ] **"Who this is for" Cards**
  - Location: `src/app/page.tsx` → Who This Is For section
  - 4 FeatureCard components - update titles and descriptions

- [ ] **"Two paths" Comparison**
  - Location: `src/app/page.tsx` → Two Paths Comparison section
  - Update items in both ComparisonCard components

- [ ] **"What you get inside" Features**
  - Location: `src/app/page.tsx` → What You Get Inside section
  - 6 FeatureCard components - update titles and descriptions

- [ ] **Skills Section**
  - Location: `src/app/page.tsx` → Skills Section
  - Update the array of skills to match your curriculum

## ❓ FAQ Section

- [ ] **Update FAQ Items**
  - Location: `src/app/page.tsx` → FAQ Accordion section
  - 6 FaqItem components - update questions and answers
  - Add or remove FAQ items as needed

## 🎨 Branding

- [ ] **Update Brand Name**
  - Location: `src/app/page.tsx` → Navigation and Footer
  - Search for: "Polymarket Forecast Lab"
  - Update if needed

- [ ] **Update Footer Disclaimer**
  - Location: `src/app/page.tsx` → Footer section
  - Customize the disclaimer text if needed

## 🖼️ Visual Customization

- [ ] **Add Icons to Feature Cards** (Optional)
  - Location: `src/app/page.tsx` → FeatureCard components
  - Add icon prop with SVG or icon component

- [ ] **Customize Colors** (Optional)
  - Location: `src/app/globals.css` and component Tailwind classes
  - Current accent: `emerald-400`
  - Update to match your brand colors

## 📱 Testing

- [ ] **Test on Mobile**
  - Verify all sections look good on mobile devices
  - Check button sizes and spacing

- [ ] **Test Navigation**
  - Verify sticky nav works correctly
  - Test "Learn More" button scrolls to "How it works"

- [ ] **Test FAQ Accordion**
  - Verify open/close functionality
  - Check smooth transitions

- [ ] **Test All CTA Buttons**
  - Verify all buttons link to Podia checkout URL
  - Test in new tab/window behavior

## 🚀 Deployment

- [ ] **Update Metadata**
  - Location: `src/app/layout.tsx`
  - Update title and description for SEO

- [ ] **Build Test**
  - Run `npm run build` to ensure no errors
  - Fix any TypeScript or linting issues

- [ ] **Deploy**
  - Deploy to Vercel, Netlify, or your preferred platform
  - Verify production build works correctly

## 📝 Additional Customizations

- [ ] **Add Analytics** (Optional)
  - Add Google Analytics, Plausible, or your preferred analytics
  - Location: `src/app/layout.tsx` or create analytics component

- [ ] **Add Social Proof** (Optional)
  - Add testimonials section
  - Add customer logos
  - Add case studies

- [ ] **Add Email Capture** (Optional)
  - Add email signup form
  - Integrate with your email service

- [ ] **Add Blog/Resources Link** (Optional)
  - Add navigation link to blog or resources
  - Update footer with additional links

---

**Quick Reference:**
- Main content file: `src/app/page.tsx`
- Components: `src/components/`
- Global styles: `src/app/globals.css`
- Layout/Metadata: `src/app/layout.tsx`

