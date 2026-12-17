import type { MDXComponents } from "mdx/types";
import { Todo } from "@/components/Todo";
import { Figure } from "@/components/Figure";

const components: MDXComponents = { Todo, Figure };

export function useMDXComponents(): MDXComponents {
  return components;
}
