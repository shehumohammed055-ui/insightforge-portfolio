import { evaluate } from "@mdx-js/mdx";
import type { ComponentType, ReactNode } from "react";
import * as runtime from "react/jsx-runtime";

/**
 * Compile and render a case-study MDX string on the server (React Server
 * Components). Replaces next-mdx-remote, whose RSC renderer dropped non-string
 * JSX props such as arrays (used by KeyTakeaways and Tabs).
 */
export async function renderMdx(
  source: string,
  components: Record<string, unknown>,
): Promise<ReactNode> {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    development: false,
  });
  const MdxContent = Content as ComponentType<{
    components?: Record<string, unknown>;
  }>;
  return <MdxContent components={components} />;
}
