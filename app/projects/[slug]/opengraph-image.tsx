import { ImageResponse } from "next/og";
import { getCategory } from "@/lib/categories";
import { getProjectBySlug } from "@/lib/projects";

export const alt = "InsightForge project case study";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Per-project Open Graph image: generated from the project title, category
 * and summary (section 12.2 of the brief).
 */
export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const category = project ? getCategory(project.category) : undefined;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0b1f3a 0%, #12315c 65%, #1a5fa8 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#f8fafc",
              color: "#12315c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            IF
          </div>
          <div style={{ fontSize: 28, fontWeight: 700 }}>InsightForge</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 20px",
              borderRadius: 999,
              background: "#7cc4fa",
              color: "#0b1f3a",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            {category?.label ?? "Project case study"}
          </div>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, maxWidth: 1000 }}>
            {project?.title ?? "Project case study"}
          </div>
          {project ? (
            <div style={{ fontSize: 26, color: "#bfe0ff", lineHeight: 1.35, maxWidth: 1000 }}>
              {project.summary}
            </div>
          ) : null}
        </div>

        <div style={{ fontSize: 22, color: "#94a3b8" }}>
          Case study · Problem, method, results and lessons learned
        </div>
      </div>
    ),
    size,
  );
}
