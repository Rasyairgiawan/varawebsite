import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SectionBadge from "@/components/ui/SectionBadge";
import { ARTICLES_DATA } from "@/data/siteData";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ARTICLES_DATA.map(({ slug }) => ({ slug }));
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = ARTICLES_DATA.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <main>
      <header className="relative overflow-hidden border-b border-slate-100 bg-white px-4 pb-14 pt-12 sm:px-6 sm:pb-20">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${article.gradient} opacity-20`}
        />
        <div className="relative mx-auto max-w-4xl text-center">
          <SectionBadge>{article.badge}</SectionBadge>
          <p className="mb-3 text-xs font-medium text-slate-500">
            {article.date}
          </p>
          <h1 className="mb-5 text-3xl font-extrabold leading-tight tracking-tight text-[#091534] sm:text-4xl lg:text-[46px]">
            {article.title}
          </h1>
          <p className="mx-auto max-w-2xl text-base font-medium leading-relaxed text-slate-600 sm:text-lg">
            {article.excerpt}
          </p>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <Image
          src={article.image}
          alt={`Ilustrasi artikel: ${article.title}`}
          className="mb-10 aspect-[16/9] w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
          width={1200}
          height={675}
        />
        <div className="space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-3 text-xl font-bold text-slate-900 sm:text-2xl">
                {section.heading}
              </h2>
              <div className="space-y-4 text-[15px] leading-8 text-slate-600">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-blue-100 bg-blue-50 p-6 text-center sm:p-8">
          <h2 className="mb-2 text-xl font-bold text-slate-900">
            Siap merencanakan website untuk bisnis Anda?
          </h2>
          <p className="mb-5 text-sm leading-relaxed text-slate-600">
            Lihat karya Varawebs atau diskusikan kebutuhan proyek Anda bersama
            tim kami.
          </p>
          <Link
            className="inline-flex rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
            href="/portofolio/"
          >
            Lihat Portofolio
          </Link>
        </div>
      </article>
    </main>
  );
}
