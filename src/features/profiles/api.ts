import { fakerPT_BR as faker } from "@faker-js/faker";
import { mockDelay } from "@/lib/mock-delay";

export interface PerfilBusca {
  id: string;
  nome: string;
  query: string;
  criadoEm: string;
}

let perfisStore: PerfilBusca[] = [
  {
    id: faker.string.uuid(),
    nome: "Analista Fiscal Sênior",
    query: "Analista Fiscal com Lucro Real e Power BI",
    criadoEm: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: faker.string.uuid(),
    nome: "Departamento Pessoal Pleno",
    query: "Departamento Pessoal eSocial Rotinas Trabalhistas",
    criadoEm: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export async function listPerfis(): Promise<PerfilBusca[]> {
  await mockDelay(150);
  return perfisStore;
}

export async function createPerfil(nome: string, query: string): Promise<PerfilBusca> {
  await mockDelay(300);
  const perfil: PerfilBusca = {
    id: faker.string.uuid(),
    nome,
    query,
    criadoEm: new Date().toISOString(),
  };
  perfisStore = [perfil, ...perfisStore];
  return perfil;
}

export async function deletePerfil(id: string): Promise<void> {
  await mockDelay(200);
  perfisStore = perfisStore.filter((p) => p.id !== id);
}
