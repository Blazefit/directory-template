# Verify: directory template

Done means a clean build passes, and a person in a real browser can search, open a listing, call it, and reach a working form, both locally and on the live site. Mocks, fixtures and canned responses do not count.

## Local
1. Run `npm ci`, then `npm run build`. Expect `Processing 15 listings across 3 states`, `Generated 39 pages`, and exit code 0. Output is in `_site/`.
2. Run `npm run serve` (after the build, it does not regenerate data). Open http://localhost:8080/directory-template/ in a real browser. The path comes from `basePath`. If 8080 is busy, use the URL it prints.
3. Type `Miami` in the home search and submit. The URL gains `?q=Miami`, and Happy Paws Mobile Vet appears first with the "Featured · Paid placement" label. The Network tab shows a 200 for `search-index.json`.
4. Search `Vaccinations`: expect 3 listings. Search `33139`: expect the Miami listing.
5. Open `/fl/` (under the base path), filter by city, then open `/fl/naples/` and the Coastal Veterinary Services profile. Name, city, phone and source must match `listings.json`. The call button must be a `tel:+1` link.
6. On that profile, click "Claim your free listing". The dialog opens, Escape closes it, and focus returns to the link. Do not submit.
7. On `/claim-listing/`, search `Coastal`. The claim link must open the profile with the dialog showing.
8. On `/get-featured/`, submit the form empty. The browser must block it, and the Network tab must show no request to `api.web3forms.com`.
9. Repeat steps 3 to 8 at 375 px wide. No sideways scroll, and the bottom action bar must not cover content.

## Live (read-only check)
10. Repeat steps 3 to 8 at https://blazefit.github.io/directory-template/. Open `sitemap.xml` and `robots.txt` there: every URL uses that domain and base path.
11. After a shared template change is copied to a site, check home, one city, one profile and `/get-featured/` on https://dockrepairpros.com, https://seawallrepairpros.com and https://batremovalservice.com.

## Write actions (only with Jason's OK)
12. Send one clearly marked test through each form: claim, featured question, new listing. Expect a real 200 from `https://api.web3forms.com/submit`, a redirect to `/thank-you/?type=claim`, `featured` or `listing`, and the email in the inbox.
13. Deploy: a push to `main` publishes through `.github/workflows/deploy.yml`. Confirm the Actions run is green, then repeat step 10.
14. If a site sets `featuredPaymentUrl`, open the link and compare price and term with the page. Do not pay.

## Edge cases
- [ ] In a throwaway copy, set `contactEmail` to empty, to `PLACEHOLDER`, then to `contact@example.com` with `isDemo` false. Each build must exit 1.
- [ ] A search with no match (`zzzz`) shows the "We don't have listings matching" message and city links.
- [ ] A bad URL shows the 404 page with search and state links.
- [ ] With JavaScript off, state, city and profile pages still work.
- [ ] The `botcheck` box is hidden with `display:none` and unchecked on every form.
- [ ] No text from another trade. Known leak: "Marine contractor in" is hardcoded in `panels.njk`, `city.njk` and `state.njk`.

`TESTING.md` and `VERIFICATION.md` still describe FormSubmit, which is no longer used. `test-site.js` ignores the base path and only prints warnings on some failures, so its "All tests passed" line is not proof.

Report: record PASS / FAIL / SKIPPED per step with one line of evidence (URL, output or screenshot path).
