import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Link e navegação que mantêm o idioma da página atual. Links externos passam sem alteração. */
export const { Link, usePathname, useRouter } = createNavigation(routing);
