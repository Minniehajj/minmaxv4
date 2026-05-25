import { draftMode } from "next/headers";
import { PaginatedClient } from "@/components/PaginatedClient";
import {
  getAllPostSlugsByAuthor,
  getAllPostsByAuthor,
} from "@/lib/fetch/getPosts";

const AuthorPostsPaginated = async ({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) => {
  const { slug, page } = await params;
  const currentPage = Number(page);
  const { isEnabled } = await draftMode();
  const posts = await getAllPostsByAuthor(slug, currentPage, isEnabled);
  const { totalPages } = await getAllPostSlugsByAuthor(slug, isEnabled);
  return (
    <main className="pt-2 pb-12">
      <PaginatedClient
        posts={posts}
        totalPages={totalPages}
        params={{ slug, page: currentPage }}
      />
    </main>
  );
};

export default AuthorPostsPaginated;
