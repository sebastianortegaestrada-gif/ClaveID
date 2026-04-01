import { PrismaClient, CredentialStatus, ConsentStatus, IssuerStatus, PresentationTokenStatus, UserRole, UserStatus } from '@prisma/client';
import { createHash, randomUUID } from 'node:crypto';

const prisma = new PrismaClient();

const defaultVisibleAttributes = [
  'holder_name',
  'credential_type',
  'issuer_name',
  'issue_date',
  'expiration_date',
  'status',
  'integrity_reference',
];

const hashPassword = (value: string) => createHash('sha256').update(value).digest('hex');

async function main() {
  await prisma.auditLog.deleteMany();
  await prisma.consent.deleteMany();
  await prisma.presentationToken.deleteMany();
  await prisma.credentialAttribute.deleteMany();
  await prisma.credential.deleteMany();
  await prisma.issuer.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  const issuerUser = await prisma.user.create({
    data: {
      fullName: 'Isabel Emisora',
      email: 'issuer@claveid.demo',
      passwordHash: hashPassword('ClaveID123'),
      role: UserRole.ISSUER,
      status: UserStatus.ACTIVE,
    },
  });

  const holderUser = await prisma.user.create({
    data: {
      fullName: 'Héctor Holder',
      email: 'holder@claveid.demo',
      passwordHash: hashPassword('ClaveID123'),
      role: UserRole.HOLDER,
      status: UserStatus.ACTIVE,
    },
  });

  const verifierUser = await prisma.user.create({
    data: {
      fullName: 'Verónica Verifier',
      email: 'verifier@claveid.demo',
      passwordHash: hashPassword('ClaveID123'),
      role: UserRole.VERIFIER,
      status: UserStatus.ACTIVE,
    },
  });

  const issuer = await prisma.issuer.create({
    data: {
      issuerName: 'Talento Seguro RH',
      issuerType: 'Empresa privada',
      status: IssuerStatus.ACTIVE,
      ownerUserId: issuerUser.userId,
    },
  });

  const now = new Date();

  const activeCredential = await prisma.credential.create({
    data: {
      issuerId: issuer.issuerId,
      holderUserId: holderUser.userId,
      credentialType: 'Credencial de Identidad Verificada para Proceso Laboral',
      issueDate: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
      expirationDate: new Date(now.getTime() + 120 * 24 * 60 * 60 * 1000),
      status: CredentialStatus.ACTIVE,
      hashReference: randomUUID(),
      integrityReference: `local-anchor:${now.toISOString()}`,
      consentScopeDefault: JSON.stringify(defaultVisibleAttributes),
      createdBy: issuerUser.userId,
    },
  });

  const expiredCredential = await prisma.credential.create({
    data: {
      issuerId: issuer.issuerId,
      holderUserId: holderUser.userId,
      credentialType: 'Credencial de Identidad Verificada para Proceso Laboral',
      issueDate: new Date(now.getTime() - 400 * 24 * 60 * 60 * 1000),
      expirationDate: new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000),
      status: CredentialStatus.EXPIRED,
      hashReference: randomUUID(),
      integrityReference: `local-anchor:${new Date(now.getTime() - 300 * 24 * 60 * 60 * 1000).toISOString()}`,
      consentScopeDefault: JSON.stringify(defaultVisibleAttributes),
      createdBy: issuerUser.userId,
    },
  });

  const revokedCredential = await prisma.credential.create({
    data: {
      issuerId: issuer.issuerId,
      holderUserId: holderUser.userId,
      credentialType: 'Credencial de Identidad Verificada para Proceso Laboral',
      issueDate: new Date(now.getTime() - 100 * 24 * 60 * 60 * 1000),
      expirationDate: new Date(now.getTime() + 100 * 24 * 60 * 60 * 1000),
      status: CredentialStatus.REVOKED,
      hashReference: randomUUID(),
      integrityReference: `local-anchor:${new Date(now.getTime() - 80 * 24 * 60 * 60 * 1000).toISOString()}`,
      consentScopeDefault: JSON.stringify(defaultVisibleAttributes),
      createdBy: issuerUser.userId,
      revokedAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000),
      revocationReason: 'Documento soporte inconsistente en validación interna.',
    },
  });

  for (const credential of [activeCredential, expiredCredential, revokedCredential]) {
    await prisma.credentialAttribute.createMany({
      data: [
        {
          credentialId: credential.credentialId,
          attributeName: 'holder_name',
          attributeValue: holderUser.fullName,
          isVisibleToVerifier: true,
        },
        {
          credentialId: credential.credentialId,
          attributeName: 'credential_type',
          attributeValue: credential.credentialType,
          isVisibleToVerifier: true,
        },
        {
          credentialId: credential.credentialId,
          attributeName: 'issuer_name',
          attributeValue: issuer.issuerName,
          isVisibleToVerifier: true,
        },
      ],
    });
  }

  await prisma.presentationToken.create({
    data: {
      credentialId: activeCredential.credentialId,
      holderUserId: holderUser.userId,
      token: randomUUID(),
      expiresAt: new Date(now.getTime() + 2 * 60 * 60 * 1000),
      status: PresentationTokenStatus.ACTIVE,
    },
  });

  await prisma.consent.create({
    data: {
      credentialId: activeCredential.credentialId,
      holderUserId: holderUser.userId,
      verifierUserId: verifierUser.userId,
      verifierName: verifierUser.fullName,
      sharedAttributes: defaultVisibleAttributes,
      consentStatus: ConsentStatus.GRANTED,
    },
  });

  await prisma.auditLog.createMany({
    data: [
      {
        eventType: 'CREDENTIAL_ISSUED',
        actorRole: UserRole.ISSUER,
        actorId: issuerUser.userId,
        credentialId: activeCredential.credentialId,
        eventMetadata: { summary: 'Emisión de credencial activa para demo.' },
      },
      {
        eventType: 'CREDENTIAL_REVOKED',
        actorRole: UserRole.ISSUER,
        actorId: issuerUser.userId,
        credentialId: revokedCredential.credentialId,
        eventMetadata: { reason: revokedCredential.revocationReason },
      },
      {
        eventType: 'CONSENT_GRANTED',
        actorRole: UserRole.HOLDER,
        actorId: holderUser.userId,
        credentialId: activeCredential.credentialId,
        eventMetadata: { verifier: verifierUser.email },
      },
    ],
  });

  console.log('Seed completado. Usuarios demo listos para login por rol.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
