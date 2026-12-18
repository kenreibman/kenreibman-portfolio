import { Button } from "@/components/el/ui";
import { Band, label, title } from "@/components/eve/PageSections";

export default function NotFound() {
  return (
    <Band id="missing" theme="blue" glow className="grid min-h-[75svh] items-center pt-36 text-center">
      <p className={label}>404</p>
      <h1 id="missing-title" className={`${title} my-8`}>Page not found</h1>
      <Button href="/">Back to Ken Reibman</Button>
    </Band>
  );
}
