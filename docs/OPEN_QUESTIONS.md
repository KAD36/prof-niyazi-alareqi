# Open Questions for the Professor / User

These items were identified during strict cross-checking of `CV(E)_Niyazi Al-Areqi.pdf` and `CV(A)_Niyazi Al-Areqi.pdf`. None block starting Phase 1 structure/design, and all can be confirmed before final Phase 2 deployment.

---

## 1. High-Priority Public Display & Privacy Permissions

1. **Portrait Photo:** Both CVs include an ID-style portrait on page 1. Do you approve displaying that portrait on the About/Hero profile (or do you have a higher-resolution academic portrait to place in `source/`), or should the site remain portrait-free?
2. **Email & Phone Visibility:** Both CVs list two emails (`niyazi75.alareqi@taiz.edu.ye` and `niyazi75.alareqi@gmail.com`) and two Yemeni mobile numbers (`+967-775707172`, `+967-738123525`). Which email(s) should be public, and should the mobile numbers remain omitted for privacy? *(Note: Home address, date of birth, and family status are omitted by default.)*
3. **Google Scholar & Scopus Links:**
   - The CV's Google Scholar link (`http://www.scholar.google.com/citations? Niyazi A. S. Al-Areqi`) is missing the `?user=<ID>` parameter. What is the exact working Google Scholar profile URL?
   - From the Arabic CV screenshot (p. 18), the Professor's **Scopus Author ID is `25251132400`**. Confirm linking `https://www.scopus.com/authid/detail.uri?authorId=25251132400`.
   - Confirm whether the LinkedIn link (`linkedin.com/pub/niyazi-a-s-al-areqi/18/a75/424`) is still the active LinkedIn URL.
4. **Downloadable Public CV PDF:** Would you like a sanitized public CV PDF linked on `/contact` / `/about`, or should visitors request the full CV via email?

---

## 2. Minor Factual Discrepancies Between EN & AR CVs

5. **Publication Numbering (`76` vs `77` items):** Both CVs skip straight through `1..76` while assigning `(63)` to two separate 2022 *Bulletin of GSTU* papers (*Al-Qadasy et al.* and *Boika et al.*). Should we display all 77 verified articles accurately (fixing sequential display while noting the CV entries)?
6. **Optional Verified DOI Enrichment:** Only papers `(67)`–`(74)` include DOIs in the CV. May we run OpenAlex/CrossRef verification strictly on the Professor's existing titles `(1)`–`(66)` to attach official verified DOI links (always confirming exact title, year, and co-author match)?
7. **Peer-Review Count (`97` vs `94`):** `CV(E)` states `97` reviewed articles in the heading while the journal table below it sums to `94`. Should we show the exact per-journal table breakdown (`19` venues) rather than an unverified aggregate, or confirm the exact updated count?
8. **Minor Date & Book Metadata Differences:**
   - Associate Professor promotion date: `18 April 2017` (`CV(E)`) vs `21 April 2017` (`CV(A)`).
   - Japan R&D Fund start date: `20 Nov 2021` (`CV(E)`) vs `11 Jan 2021` (`CV(A)`).
   - ACS / Indian Society of Chemists membership year: `2007` (`CV(E)`) vs `2017` (`CV(A)`).
   - Book `(4)` *Fundamentals of Medicinal Chemistry* (2022): `CV(E)` lists co-author `Amin Abirihi` (`Approved`), while `CV(A)` lists `Mufeed K.A. Hassan` (`Under Approval`).

---

## 3. Phase 2 Deployment Target (Needed Later After Local Approval)

9. **Preferred Slug & Hosting:** When local preview is approved, what GitHub repository name and Vercel project slug would you prefer (e.g., `prof-niyazi-alareqi` or `niyazi-al-areqi`)?
