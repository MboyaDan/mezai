-- Stage 30 (D-173): contributors accept two more documents, each on its own
-- record: the code of conduct (which replaces the acceptable use policy) and
-- the contributor non-disclosure agreement. 'acceptable_use' stays allowed
-- because consent rows are append-only and older acceptances keep their key.

-- +goose Up
ALTER TABLE consents DROP CONSTRAINT consents_document_check;
ALTER TABLE consents ADD CONSTRAINT consents_document_check CHECK (document IN (
  'privacy_notice', 'terms_of_use', 'contributor_terms', 'acceptable_use', 'code_of_conduct', 'contributor_nda'));

-- +goose Down
-- Fails while any row uses a new key; consent records are never deleted to roll back.
ALTER TABLE consents DROP CONSTRAINT consents_document_check;
ALTER TABLE consents ADD CONSTRAINT consents_document_check CHECK (document IN (
  'privacy_notice', 'terms_of_use', 'contributor_terms', 'acceptable_use'));
