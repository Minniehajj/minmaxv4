import { redirect } from "next/navigation";

const RedirectedArticle = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  // if a user lands here, they should be redirected to the article page with the slug
  redirect(`/article/${slug}`);
};

export default RedirectedArticle;
