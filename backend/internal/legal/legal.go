// Package legal holds the current version of each legal document a user can
// accept. The texts live in frontend/content/legal.ts; a frontend test checks
// that the versions there match these.
package legal

// Document keys as stored in consents.document.
const (
	PrivacyNotice    = "privacy_notice"
	TermsOfUse       = "terms_of_use"
	ContributorTerms = "contributor_terms"
	CodeOfConduct    = "code_of_conduct"
	ContributorNDA   = "contributor_nda"
	// AcceptableUse was replaced by CodeOfConduct (D-173). It stays as a key
	// because older consent rows hold it; it can no longer be accepted.
	AcceptableUse = "acceptable_use"
)

// Current maps each document to the version in force. Raise a version here
// and in legal.ts together; contributors are then asked to accept again.
// 0.2 (2026-11-08): the privacy notice adds the National ID fingerprint and
// the contributor terms add one account per person (D-078).
// 0.3 (2026-11-09): screening (experience form, optional CV, interview), D-100.
// 0.4 (2026-11-16): M-Pesa's registered name compared on each direct payment, D-139.
// Privacy notice 0.5 (2026-11-28): optional sign-in with Google, D-171.
// Contributor terms 0.5 (2026-11-30): point to the code of conduct and the
// non-disclosure agreement, both new at 0.1 and accepted separately, D-173.
var Current = map[string]string{
	PrivacyNotice:    "0.5",
	TermsOfUse:       "0.1",
	ContributorTerms: "0.5",
	CodeOfConduct:    "0.1",
	ContributorNDA:   "0.1",
}

// ContributorRequired are the documents a contributor accepts at sign-up and
// again whenever their version changes (brief 6.2).
var ContributorRequired = []string{PrivacyNotice, ContributorTerms, CodeOfConduct, ContributorNDA}

// Outstanding returns the required documents whose current version is not in
// accepted (document → latest accepted version), in ContributorRequired order.
func Outstanding(accepted map[string]string) []string {
	out := []string{}
	for _, d := range ContributorRequired {
		if accepted[d] != Current[d] {
			out = append(out, d)
		}
	}
	return out
}
