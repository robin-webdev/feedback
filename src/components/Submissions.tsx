import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import api from "@/routes.api";
import { Submission } from "@/types/types";
import { useEffect, useState } from "react";
import StarDisplay from "./StarDisplay";
import { MessageSquare, Bug, Sparkles, AlertCircle } from "lucide-react";
import StatCard from "./StatCard";

export const theme = {
  pageBg: "bg-sky-50 min-h-screen",
  cardBg: "bg-white",
  cardBorder: "border-sky-100",
  headerBorder: "border-sky-100",
  tableHeaderBg: "bg-sky-50",
  tableRowHover: "hover:bg-sky-50/60",
  divider: "border-sky-100",

  textPrimary: "text-sky-950",
  textSecondary: "text-sky-700",
  textMuted: "text-sky-500",
  textFaint: "text-sky-400",

  accent: "bg-sky-600",
  accentText: "text-white",

  statColors: {
    total: { value: "text-sky-900", bg: "bg-sky-50", border: "border-sky-200" },
    bugs: {
      value: "text-rose-600",
      bg: "bg-rose-50",
      border: "border-rose-200",
    },
    features: {
      value: "text-sky-600",
      bg: "bg-sky-100",
      border: "border-sky-200",
    },
    rating: {
      value: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200",
    },
  },

  category: {
    bug: "bg-rose-50 text-rose-600 border-rose-200",
    feature: "bg-sky-100 text-sky-700 border-sky-200",
    general: "bg-sky-50 text-sky-600 border-sky-200",
    praise: "bg-emerald-50 text-emerald-600 border-emerald-200",
  },
};

const categoryEmoji: Record<string, string> = {
  bug: "🐛",
  feature: "✨",
  general: "💬",
  praise: "🙌",
};

export default function Submissions() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  useEffect(() => {
    if (api) {
      setLoading(true);
      api
        .get("/submissions", {
          headers: { "X-WP-Nonce": window.feedbackAdmin.nonce },
        })
        .then((response) => {
          setSubmissions(response.data);
          setLoading(false);
        });
    } else {
      console.error("Error fetching submissions....");
      setLoading(false);
    }

    return () => {
      setLoading(false);
    };
  }, []);

  const avgRating = submissions.length
    ? (
        submissions.reduce((a, s) => a + Number(s.rating), 0) /
        submissions.length
      ).toFixed(1)
    : "—";

  if (loading) {
    return (
      <div className={`${theme.pageBg} flex items-center justify-center`}>
        <div className="flex flex-col items-center gap-3">
          <div className="w-6 h-6 border-2 border-neutral-300 border-t-neutral-700 rounded-full animate-spin" />
          <p className={`text-sm ${theme.textMuted}`}>Loading submissions...</p>
        </div>
      </div>
    );
  }

  if (!submissions.length) {
    return (
      <div className={`${theme.pageBg} flex items-center justify-center`}>
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="w-12 h-12 rounded-full bg-neutral-200 flex items-center justify-center">
            <MessageSquare size={20} className={theme.textMuted} />
          </div>
          <p className={`text-sm font-medium ${theme.textPrimary}`}>
            No submissions yet
          </p>
          <p className={`text-xs ${theme.textMuted} max-w-48`}>
            Feedback from your visitors will appear here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${theme.pageBg} p-8 font-sans`}>
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* ── Page Header ── */}
        <div className="flex items-end justify-between">
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-widest ${theme.textMuted} mb-1`}
            >
              Dashboard
            </p>
            <h1
              className={`text-3xl font-bold tracking-tight ${theme.textPrimary}`}
            >
              Feedback
            </h1>
          </div>
          <div
            className={`flex items-center gap-2 text-xs ${theme.textMuted} bg-white border ${theme.cardBorder} rounded-full px-3 py-1.5`}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            {submissions.length} total responses
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <StatCard
            label="Total"
            value={submissions.length}
            icon={<MessageSquare size={13} />}
            colors={theme.statColors.total}
          />
          <StatCard
            label="Bugs"
            value={submissions.filter((s) => s.category === "bug").length}
            icon={<Bug size={13} />}
            colors={theme.statColors.bugs}
          />
          <StatCard
            label="Features"
            value={submissions.filter((s) => s.category === "feature").length}
            icon={<Sparkles size={13} />}
            colors={theme.statColors.features}
          />
          <StatCard
            label="Avg Rating"
            value={avgRating === "—" ? "—" : `${avgRating} ★`}
            icon={<AlertCircle size={13} />}
            colors={theme.statColors.rating}
          />
        </div>

        <Card
          className={`${theme.cardBg} border ${theme.cardBorder} shadow-none overflow-hidden`}
        >
          <CardHeader
            className={`px-6 py-4 border-b ${theme.headerBorder} flex flex-row items-center justify-between`}
          >
            <div>
              <CardTitle
                className={`text-sm font-semibold ${theme.textPrimary}`}
              >
                All Submissions
              </CardTitle>
              <CardDescription className={`text-xs ${theme.textMuted} mt-0.5`}>
                Sorted by most recent
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow
                  className={`${theme.tableHeaderBg} hover:${theme.tableHeaderBg} border-b ${theme.divider}`}
                >
                  <TableHead
                    className={`w-12 px-6 py-3 text-xs font-semibold uppercase tracking-wider ${theme.textFaint}`}
                  >
                    #
                  </TableHead>
                  <TableHead
                    className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider ${theme.textFaint}`}
                  >
                    Name
                  </TableHead>
                  <TableHead
                    className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider ${theme.textFaint}`}
                  >
                    Email
                  </TableHead>
                  <TableHead
                    className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider ${theme.textFaint}`}
                  >
                    Category
                  </TableHead>
                  <TableHead
                    className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider ${theme.textFaint}`}
                  >
                    Rating
                  </TableHead>
                  <TableHead
                    className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider ${theme.textFaint}`}
                  >
                    Feedback
                  </TableHead>
                  <TableHead
                    className={`px-4 py-3 text-xs font-semibold uppercase tracking-wider ${theme.textFaint} text-right`}
                  >
                    Date
                  </TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {submissions.map((row, index) => (
                  <TableRow
                    key={row.id}
                    className={`${theme.tableRowHover} border-b ${theme.divider} last:border-0 transition-colors`}
                  >
                    {/* ID */}
                    <TableCell
                      className={`px-6 py-4 font-mono text-xs ${theme.textFaint} w-12`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </TableCell>

                    {/* Name */}
                    <TableCell
                      className={`px-4 py-4 font-medium text-sm ${theme.textPrimary} whitespace-nowrap`}
                    >
                      {row.name}
                    </TableCell>

                    {/* Email */}
                    <TableCell className="px-4 py-4">
                      <a
                        href={`mailto:${row.email}`}
                        className={`text-sm ${theme.textSecondary} hover:${theme.textPrimary} transition-colors underline-offset-2 hover:underline`}
                      >
                        {row.email}
                      </a>
                    </TableCell>

                    {/* Category */}
                    <TableCell className="px-4 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${
                          theme.category[
                            row.category as keyof typeof theme.category
                          ] ?? theme.category.general
                        }`}
                      >
                        {categoryEmoji[row.category]} {row.category}
                      </span>
                    </TableCell>

                    {/* Rating */}
                    <TableCell className="px-4 py-4">
                      <StarDisplay rating={row.rating} />
                    </TableCell>

                    {/* Feedback */}
                    <TableCell
                      className={`px-4 py-4 text-sm ${theme.textSecondary} max-w-xs`}
                    >
                      <div className="flex flex-col gap-1">
                        <p
                          className={
                            expandedRow === row.id
                              ? "whitespace-normal wrap-break-word"
                              : "truncate"
                          }
                        >
                          {row.feedback}
                        </p>
                        {row.feedback.length > 60 && (
                          <button
                            onClick={() =>
                              setExpandedRow(
                                expandedRow === row.id ? null : row.id,
                              )
                            }
                            className={`text-left text-xs font-medium ${theme.textMuted} hover:${theme.textSecondary} transition-colors w-fit`}
                          >
                            {expandedRow === row.id
                              ? "↑ Show less"
                              : "↓ Read more"}
                          </button>
                        )}
                      </div>
                    </TableCell>

                    {/* Date */}
                    <TableCell
                      className={`px-4 py-4 text-xs ${theme.textFaint} text-right whitespace-nowrap`}
                    >
                      {new Date(row.submitted_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
