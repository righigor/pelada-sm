interface StoryPlaceholderProps {
  titulo: string;
  destaque: string | number;
  descricao: string;
}

export default function StoryPlaceholder({
  titulo,
  destaque,
  descricao,
}: StoryPlaceholderProps) {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center bg-[#090B09] px-8 text-center text-white">
      <p className="mb-8 text-sm font-bold uppercase tracking-[0.25em] text-[#C7FF32]">
        {titulo}
      </p>

      <h2 className="break-words text-6xl font-black tracking-tight text-[#C7FF32]">
        {destaque}
      </h2>

      <p className="mt-6 max-w-xs text-lg text-white/65">{descricao}</p>
    </section>
  );
}
