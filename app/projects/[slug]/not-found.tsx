import Link from 'next/link';

export default function ProjectNotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 px-4 py-24 text-center">
      <h1 className="text-2xl font-bold text-white">Projeto não encontrado</h1>
      <p className="max-w-md text-gray-400">
        Não há um projeto com este endereço. Volte ao hub e escolha outro card.
      </p>
      <Link
        href="/#projetos"
        className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-500"
      >
        Ir para Projects Hub
      </Link>
    </div>
  );
}
