import Explorer from "@/components/Explorer";
export const metadata = { title: "All Tools" };
export default async function Tools({ searchParams }) {
  const { category = "all" } = await searchParams;
  return <Explorer key={category} initial={category} />;
}
