# Live demonstration and rehearsal

1. From a clean checkout, run the documented tests. Explain the assertion that fails if the overlap comparison is removed. Build Docker onsite. Open /api/health, then the public HTTPS site from a different device.
2. Sign in as a player. Open Facilities, allow device location and compare the first result to a farther venue. Deny permission and repeat a text search. Explain how distance.js handles missing coordinates. Demo facilities are fictional.
3. Sign in as an administrator. Add a draft with a verified coordinate pair, publish it, then block a future hour. Attempt a conflicting two-hour booking as a player. Check that the server also rejects the conflict. Use a test venue, never a live booking.
4. In Atlas show the four non-user collections, their counts, isDemo and the Date type of createdAt. Explain why bookingDate is stored separately as a calendar day in Oman.
5. Compare the actual GitHub commits to the declared contributions. Both members should be able to trace a request from screen to handler and back. Use the following practice tasks only before the assessment.

## Proposed practice split

Hafidh Abdullah Albusais — trace Facilities.jsx through Nearby.jsx and distance.js. Add a distance filter and a test for missing locations. Explain why sorting must not mutate Redux state.

Osama Salim Alabdli — trace server/index.js through validation.js, admin.js and the Mongoose schemas. Demonstrate how an invalid duration is rejected. Explain the effect of mounting the API below /api on route checks.

## Submission

Each member should upload the same source, original Figma file, repository URL, public URL and completed PDF. Replace every pending field. Check the personal AI estimates and module descriptions against actual work. Demonstrate Docker and deployment onsite, not by screenshot.
