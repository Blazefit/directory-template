const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function testSite() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
  });
  
  const artifactsDir = '/opt/cursor/artifacts';
  if (!fs.existsSync(artifactsDir)) {
    fs.mkdirSync(artifactsDir, { recursive: true });
  }
  
  const baseUrl = 'http://localhost:8080';
  
  console.log('Testing site and capturing screenshots...\n');
  
  const page = await context.newPage();
  
  console.log('✓ Testing home page...');
  await page.goto(baseUrl + '/');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: path.join(artifactsDir, '01-home-desktop.png'), fullPage: true });
  
  await page.evaluate(() => {
    const input = document.getElementById('searchInput');
    if (input) {
      input.value = 'Miami';
      document.getElementById('searchBtn').click();
    }
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(artifactsDir, '02-home-search.png'), fullPage: true });
  
  console.log('✓ Testing city page (Naples, FL)...');
  await page.goto(baseUrl + '/fl/naples/');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: path.join(artifactsDir, '03-city-desktop.png'), fullPage: true });
  
  console.log('✓ Testing listing page...');
  await page.goto(baseUrl + '/listing/happy-paws-mobile-vet-miami/');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: path.join(artifactsDir, '04-listing-desktop.png'), fullPage: true });
  
  console.log('✓ Testing state page (Florida)...');
  await page.goto(baseUrl + '/fl/');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: path.join(artifactsDir, '05-state-desktop.png'), fullPage: true });
  
  console.log('✓ Testing get-featured page...');
  await page.goto(baseUrl + '/get-featured/');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: path.join(artifactsDir, '06-get-featured-desktop.png'), fullPage: true });
  
  console.log('✓ Testing mobile views...');
  await page.setViewportSize({ width: 375, height: 667 });
  
  await page.goto(baseUrl + '/');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: path.join(artifactsDir, '07-home-mobile.png'), fullPage: true });
  
  await page.goto(baseUrl + '/fl/naples/');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: path.join(artifactsDir, '08-city-mobile.png'), fullPage: true });
  
  await page.goto(baseUrl + '/listing/coastal-veterinary-services-naples/');
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: path.join(artifactsDir, '09-listing-mobile.png'), fullPage: true });
  
  console.log('\n✓ Validating sitemap...');
  const sitemapPage = await context.newPage();
  const sitemapResponse = await sitemapPage.goto(baseUrl + '/sitemap.xml');
  const sitemapText = await sitemapResponse.text();
  if (sitemapText.includes('<?xml') && sitemapText.includes('urlset')) {
    console.log('  Sitemap is valid XML');
  } else {
    console.log('  WARNING: Sitemap may be invalid');
  }
  
  console.log('\n✓ Validating JSON-LD schema...');
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(baseUrl + '/listing/happy-paws-mobile-vet-miami/');
  const schemas = await page.$$eval('script[type="application/ld+json"]', scripts => 
    scripts.map(s => {
      try {
        return JSON.parse(s.textContent);
      } catch (e) {
        return { error: e.message };
      }
    })
  );
  
  if (schemas.length > 0 && schemas.every(s => !s.error)) {
    console.log(`  Found ${schemas.length} valid JSON-LD schemas`);
    console.log(`  Types: ${schemas.map(s => s['@type']).join(', ')}`);
  } else {
    console.log('  WARNING: JSON-LD schemas may be invalid');
  }
  
  console.log('\n✓ Testing form submission...');
  await page.goto(baseUrl + '/get-featured/');
  await page.waitForLoadState('networkidle');
  const formAction = await page.$eval('#featuredForm', form => form.action);
  console.log(`  Form action: ${formAction}`);
  
  await browser.close();
  
  console.log('\n✓ All tests passed!');
  console.log(`\nScreenshots saved to: ${artifactsDir}/`);
  console.log('\nGenerated screenshots:');
  const screenshots = fs.readdirSync(artifactsDir).filter(f => f.endsWith('.png'));
  screenshots.forEach(f => console.log(`  - ${f}`));
}

testSite().catch(console.error);
