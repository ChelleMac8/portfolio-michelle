import { linkedIn } from "./profile";

export const certificateCategories = {
  clinical: "Certificações clínicas",
  license: "Licenças profissionais",
  complementary: "Formação complementar",
  lifeSupport: "Suporte de vida",
  equipment: "Equipamentos clínicos",
} as const;

export type CertificateCategory = keyof typeof certificateCategories;

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issued: string;
  expires?: string;
  categories: readonly [CertificateCategory, ...CertificateCategory[]];
  source?: string;
  logo?: string;
  publicIdentifier?: string;
  verificationUrl?: string;
  // Associate only a publication copy reviewed for sensitive information.
  publicDocument?: { type: "pdf" | "image"; url: `/certificados/${string}`; preview?: `/certificados/${string}` };
}

export const certificates: readonly Certificate[] = [
  {
    id: "suporte-basico",
    title: "Suporte Básico de Vida e Desfibrilhação Automática Externa",
    issuer: "CESPU",
    issued: "2025-08-01",
    expires: "2030-04-26",
    categories: ["clinical", "lifeSupport"],
    source: linkedIn,
    logo: "/certificados/logo-cespu.jpg",
    publicDocument: { type: "pdf", url: "/certificados/suporte-basico-dae.pdf", preview: "/certificados/suporte-basico-dae.jpg" },
  },
  {
    id: "suporte-avancado",
    title: "Suporte Avançado de Vida Cardiovascular",
    issuer: "PlanoSaúde · Centro de treino autorizado pela American Heart Association",
    issued: "2025-04-29",
    expires: "2027-04",
    categories: ["clinical", "lifeSupport"],
    source: linkedIn,
    logo: "/certificados/logo-planosaude.jpg",
    publicDocument: { type: "pdf", url: "/certificados/suporte-avancado.pdf", preview: "/certificados/suporte-avancado.jpg" },
  },
  {
    id: "pos-graduacao-pratica-hospitalar",
    title: "Pós-Graduação em Prática Hospitalar Avançada",
    issuer: "Escola Superior de Saúde do Vale do Ave · IPSN–CESPU",
    issued: "2026-11-20",
    categories: ["complementary"],
    logo: "/certificados/logo-cespu.jpg",
    publicDocument: { type: "pdf", url: "/certificados/pos-graduacao-pratica-hospitalar.pdf", preview: "/certificados/pos-graduacao-pratica-hospitalar.jpg" },
  },
  {
    id: "seguranca-do-paciente",
    title: "Segurança do Paciente para Enfermagem",
    issuer: "Udemy",
    issued: "2026-12-03",
    categories: ["complementary"],
    logo: "/certificados/logo-udemy.jpg",
    publicDocument: { type: "image", url: "/certificados/seguranca-do-paciente.jpg" },
  },
  {
    id: "lideranca-e-gestao",
    title: "Liderança e Gestão de Pessoas | Formação COMPLETA + 5 Extras",
    issuer: "Udemy",
    issued: "2026-12-08",
    categories: ["complementary"],
    logo: "/certificados/logo-udemy.jpg",
    publicDocument: { type: "image", url: "/certificados/lideranca-e-gestao.jpg" },
  },
  {
    id: "lucas-3",
    title: "Sistema de compressão torácica LUCAS 3",
    issuer: "Stryker",
    issued: "2025-03",
    expires: "2026-03",
    categories: ["equipment"],
    source: linkedIn,
    logo: "/certificados/stryker.png",
  },
];
