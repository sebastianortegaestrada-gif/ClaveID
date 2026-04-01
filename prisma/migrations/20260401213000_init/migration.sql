-- Initial schema for ClaveID MVP
CREATE TYPE "UserRole" AS ENUM ('ISSUER', 'HOLDER', 'VERIFIER', 'INTERNAL_ADMIN');
CREATE TYPE "UserStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED');
CREATE TYPE "IssuerStatus" AS ENUM ('ACTIVE', 'INACTIVE');
CREATE TYPE "CredentialStatus" AS ENUM ('ACTIVE', 'EXPIRED', 'REVOKED', 'INVALID');
CREATE TYPE "PresentationTokenStatus" AS ENUM ('ACTIVE', 'USED', 'EXPIRED', 'CANCELED');
CREATE TYPE "ConsentStatus" AS ENUM ('GRANTED', 'REJECTED', 'REVOKED');

CREATE TABLE "users" (
  "user_id" TEXT PRIMARY KEY,
  "full_name" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "password_hash" TEXT NOT NULL,
  "role" "UserRole" NOT NULL,
  "status" "UserStatus" NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "issuers" (
  "issuer_id" TEXT PRIMARY KEY,
  "issuer_name" TEXT NOT NULL,
  "issuer_type" TEXT NOT NULL,
  "status" "IssuerStatus" NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "owner_user_id" TEXT UNIQUE,
  CONSTRAINT "issuers_owner_user_id_fkey" FOREIGN KEY ("owner_user_id") REFERENCES "users"("user_id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE "credentials" (
  "credential_id" TEXT PRIMARY KEY,
  "issuer_id" TEXT NOT NULL,
  "holder_user_id" TEXT NOT NULL,
  "credential_type" TEXT NOT NULL,
  "issue_date" TIMESTAMP(3) NOT NULL,
  "expiration_date" TIMESTAMP(3) NOT NULL,
  "status" "CredentialStatus" NOT NULL,
  "hash_reference" TEXT NOT NULL,
  "integrity_reference" TEXT NOT NULL,
  "consent_scope_default" TEXT NOT NULL,
  "created_by" TEXT NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "revoked_at" TIMESTAMP(3),
  "revocation_reason" TEXT,
  CONSTRAINT "credentials_issuer_id_fkey" FOREIGN KEY ("issuer_id") REFERENCES "issuers"("issuer_id") ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "credentials_holder_user_id_fkey" FOREIGN KEY ("holder_user_id") REFERENCES "users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "credentials_created_by_fkey" FOREIGN KEY ("created_by") REFERENCES "users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE "credential_attributes" (
  "attribute_id" TEXT PRIMARY KEY,
  "credential_id" TEXT NOT NULL,
  "attribute_name" TEXT NOT NULL,
  "attribute_value" TEXT NOT NULL,
  "is_visible_to_verifier" BOOLEAN NOT NULL DEFAULT false,
  CONSTRAINT "credential_attributes_credential_id_fkey" FOREIGN KEY ("credential_id") REFERENCES "credentials"("credential_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE "presentation_tokens" (
  "presentation_token_id" TEXT PRIMARY KEY,
  "credential_id" TEXT NOT NULL,
  "holder_user_id" TEXT NOT NULL,
  "token" TEXT NOT NULL UNIQUE,
  "expires_at" TIMESTAMP(3) NOT NULL,
  "status" "PresentationTokenStatus" NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "presentation_tokens_credential_id_fkey" FOREIGN KEY ("credential_id") REFERENCES "credentials"("credential_id") ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT "presentation_tokens_holder_user_id_fkey" FOREIGN KEY ("holder_user_id") REFERENCES "users"("user_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE "consents" (
  "consent_id" TEXT PRIMARY KEY,
  "credential_id" TEXT NOT NULL,
  "holder_user_id" TEXT NOT NULL,
  "verifier_user_id" TEXT,
  "verifier_name" TEXT,
  "shared_attributes" JSONB NOT NULL,
  "consent_timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "consent_status" "ConsentStatus" NOT NULL,
  CONSTRAINT "consents_credential_id_fkey" FOREIGN KEY ("credential_id") REFERENCES "credentials"("credential_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE "audit_logs" (
  "event_id" TEXT PRIMARY KEY,
  "event_type" TEXT NOT NULL,
  "actor_role" "UserRole" NOT NULL,
  "actor_id" TEXT NOT NULL,
  "credential_id" TEXT,
  "event_timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "event_metadata" JSONB NOT NULL,
  CONSTRAINT "audit_logs_credential_id_fkey" FOREIGN KEY ("credential_id") REFERENCES "credentials"("credential_id") ON DELETE SET NULL ON UPDATE CASCADE
);

CREATE TABLE "sessions" (
  "session_id" TEXT PRIMARY KEY,
  "token" TEXT NOT NULL UNIQUE,
  "user_id" TEXT NOT NULL,
  "expires_at" TIMESTAMP(3) NOT NULL,
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "sessions_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("user_id") ON DELETE CASCADE ON UPDATE CASCADE
);
