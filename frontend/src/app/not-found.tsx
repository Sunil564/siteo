import Link from "next/link";
import { Arrow, PageHero } from "@/components/ui/bits";

export default function NotFound() {
  return (
    <PageHero tone="orange" title="This page is not here" lead="The link may be old, or the page may have moved. The home page has everything SITEO does.">
      <Link href="/" className="btn btn-primary">Go to the home page <Arrow /></Link>
    </PageHero>
  );
}
