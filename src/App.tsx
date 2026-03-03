import { useState } from "react";
import { MessageSquare, X, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "./components/ui/separator";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "./components/ui/card";
import { Category, FormState, Inputs } from "./types/types";
import StarRating from "./components/StarRating";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import api from "./routes.api";

function App() {
  const [state, setState] = useState<FormState>("closed");
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    setError,
    formState: { errors },
  } = useForm<Inputs>();

  const categories: { value: Category; label: string }[] = [
    { value: "bug", label: "🐛Bug Report" },
    { value: "feature", label: "✨Feature" },
    { value: "general", label: "💬General" },
    { value: "praise", label: "🙌Praise" },
  ];

  const theme = {
    bg: "bg-neutral-100",
    bgMuted: "bg-neutral-200",
    bgMutedHover: "hover:bg-neutral-300",
    border: "border-neutral-300",
    borderInput: "border-neutral-400",

    textPrimary: "text-neutral-900",
    textSecondary: "text-neutral-700",
    textMuted: "text-neutral-600",
    textError: "text-red-500",
    textInput: "placeholder:text-stone-500",

    inputBg: "bg-white",
    inputFocus: "focus:bg-white",
    inputError: "border-red-400 focus-visible:ring-red-300",

    accent: "bg-neutral-900",
    accentHover: "hover:bg-neutral-700",
    accentText: "text-white",

    successBg: "bg-teal-50",
    successBorder: "border-teal-200",
    successIcon: "text-teal-600",

    dot: "bg-teal-400",
    shadow: "shadow-[0_8px_30px_rgb(0,0,0,0.15)]",
    radius: "rounded-2xl",
  };

  const onSubmit: SubmitHandler<Inputs> = async (data) => {
    setLoading(true);
    try {
      if (api) {
        await api.post("/submit", data);
        setState("submitted");
      } else {
        throw new Error("Invalid API or API not found.");
      }
    } catch (error) {
      setError("submit", {
        message: "Error Submitting Feedback Try Again",
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  function handleClose() {
    setState("closing");
    setTimeout(() => {
      setIsVisible(false);
      setState("closed");
      reset();
    }, 300);
  }

  function handleOpen() {
    setIsVisible(true);
    setTimeout(() => setState("open"), 10);
  }

  return (
    <div className="fixed bottom-6 right-6 z-99999 flex flex-col items-end gap-3">
      {isVisible && (
        <Card
          className={`
          w-88 absolute bottom-16 overflow-hidden border ${theme.border}
          ${theme.shadow} ${theme.radius} p-0 gap-0
          transition-all duration-300 ease-out
          ${
            state === "open"
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-4 scale-95 pointer-events-none"
          }
        `}
        >
          <CardHeader
            className={`flex flex-row items-center justify-between px-5 py-3.5 border-b ${theme.border} space-y-0 ${theme.bg}`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-8 h-8 rounded-full ${theme.accent} flex items-center justify-center shadow-sm`}
              >
                <MessageSquare size={14} className={theme.accentText} />
              </div>
              <div>
                <p
                  className={`text-sm font-semibold ${theme.textPrimary} leading-tight`}
                >
                  Share Feedback
                </p>
                <p
                  className={`text-[11px] ${theme.textMuted} leading-tight mt-0.5`}
                >
                  We read every submission
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              type="button"
              className={`h-7 w-7 rounded-full ${theme.textMuted} hover:text-slate-600 ${theme.bgMutedHover}`}
            >
              <X size={14} />
            </Button>
          </CardHeader>

          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent
              className={`px-5 py-4 flex flex-col gap-3.5 ${theme.bg}`}
            >
              {/* Name + Email */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="fw-name"
                    className={`text-xs font-medium ${theme.textSecondary}`}
                  >
                    Name
                  </Label>
                  <Input
                    id="fw-name"
                    placeholder="Jane Doe"
                    type="text"
                    {...register("name", {
                      required: { value: true, message: "Name is required" },
                      minLength: { value: 3, message: "Minimum length is 3" },
                    })}
                    className={` h-8 text-sm rounded-lg ${theme.inputBg} ${
                      theme.borderInput
                    } placeholder:text-slate-300 ${theme.inputFocus} ${
                      errors.name ? theme.inputError : ""
                    } ${theme.textInput} `}
                  />
                  {errors.name && (
                    <p className={`text-[11px] ${theme.textError}`}>
                      {errors?.name?.message}
                    </p>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <Label
                    htmlFor="fw-email"
                    className={`text-xs font-medium ${theme.textSecondary}`}
                  >
                    Email
                  </Label>
                  <Input
                    id="fw-email"
                    type="text"
                    placeholder="jane@acme.com"
                    {...register("email", {
                      required: { value: true, message: "Email is required" },
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address",
                      },
                    })}
                    className={`h-8 text-sm rounded-lg ${theme.inputBg} ${
                      theme.borderInput
                    } placeholder:text-slate-300 ${theme.inputFocus} ${
                      errors.email ? theme.inputError : ""
                    }  ${theme.textInput}`}
                  />
                  {errors.email && (
                    <p className={`text-[11px] ${theme.textError}`}>
                      {errors?.email?.message}
                    </p>
                  )}
                </div>
              </div>

              <div className={`h-px ${theme.bgMuted}`} />

              {/* Category */}
              <div className="flex flex-col gap-2">
                <Label className={`text-xs font-medium ${theme.textSecondary}`}>
                  Category
                </Label>
                <Controller
                  name="category"
                  control={control}
                  rules={{ required: "Please pick a category" }}
                  render={({ field }) => (
                    <div className="flex flex-wrap gap-1.5">
                      {categories.map((c) => (
                        <button
                          key={c.value}
                          type="button"
                          onClick={() => field.onChange(c.value)}
                          className={`rounded-full px-3 py-1 text-xs font-medium border transition-all duration-150 ${
                            field.value === c.value
                              ? `${theme.accent} ${theme.accentText} border-slate-900`
                              : `${theme.bg} ${theme.textSecondary} ${theme.borderInput} hover:border-slate-400 hover:text-slate-700  `
                          }`}
                        >
                          {c.label}
                        </button>
                      ))}
                    </div>
                  )}
                />
                {errors.category && (
                  <p className={`text-[11px] ${theme.textError}`}>
                    {errors?.category?.message}
                  </p>
                )}
              </div>

              <div className={`h-px ${theme.bgMuted}`} />

              {/* Feedback */}
              <div className="flex flex-col gap-1.5">
                <Label
                  htmlFor="fw-feedback"
                  className={`text-xs font-medium ${theme.textSecondary}`}
                >
                  Your Feedback
                </Label>
                <Textarea
                  id="fw-feedback"
                  placeholder="Tell us what you think, what's broken, or what you'd love to see..."
                  {...register("feedback", {
                    required: { value: true, message: "Feedback is required" },
                    minLength: { value: 5, message: "Minimum length is 5" },
                    maxLength: { value: 100, message: "Maximum length is 100" },
                  })}
                  maxLength={100}
                  rows={3}
                  className={`text-sm rounded-lg ${theme.inputBg} ${
                    theme.borderInput
                  } placeholder:text-slate-300 ${
                    theme.inputFocus
                  } resize-none ${errors.feedback ? theme.inputError : ""} ${
                    theme.textInput
                  }`}
                />
                {errors.feedback && (
                  <p className={`text-[11px] ${theme.textError}`}>
                    {errors?.feedback?.message}
                  </p>
                )}
              </div>

              {/* Star Rating */}
              <div className="flex items-center justify-between">
                <Label className={`text-xs font-medium ${theme.textSecondary}`}>
                  Overall Rating
                </Label>
                <Controller
                  control={control}
                  name="rating"
                  render={({ field }) => (
                    <StarRating value={field.value} onChange={field.onChange} />
                  )}
                />
              </div>

              {errors?.submit && (
                <p className={`text-[11px] ${theme.textError} text-center`}>
                  {errors?.submit?.message}
                </p>
              )}
            </CardContent>

            <CardFooter
              className={`px-5 py-3 ${theme.bgMuted} border-t ${theme.border} flex items-center justify-between`}
            >
              <div className="flex items-center gap-1.5">
                <div className={`w-1 h-1 rounded-full ${theme.dot}`} />
                <p className={`text-[11px] ${theme.textMuted}`}>Never shared</p>
              </div>
              <Button
                type="submit"
                disabled={loading}
                className={`h-8 px-4 text-xs font-medium rounded-lg ${theme.accent} ${theme.accentHover} gap-1.5`}
              >
                {loading && <Loader2 size={11} className="animate-spin" />}
                {loading ? "Sending..." : "Send Feedback"}
              </Button>
            </CardFooter>
          </form>
        </Card>
      )}

      {/* Success Panel */}
      {isVisible && (
        <Card
          className={`w-88 absolute bottom-16 overflow-hidden border ${
            theme.border
          } ${theme.shadow} ${
            theme.radius
          } p-0 gap-0 transition-all duration-300 ease-out ${
            state === "submitted"
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-4 scale-95 pointer-events-none"
          }`}
        >
          <CardHeader
            className={`flex flex-row items-center justify-between px-5 py-3.5 border-b ${theme.border} space-y-0`}
          >
            <p className={`text-sm font-semibold ${theme.textPrimary}`}>
              Share Feedback
            </p>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              type="button"
              className={`h-7 w-7 rounded-full ${theme.textMuted} hover:text-slate-600 ${theme.bgMutedHover}`}
            >
              <X size={14} />
            </Button>
          </CardHeader>

          <CardContent
            className={`px-5 py-10 flex flex-col items-center gap-2 text-center ${theme.bg}`}
          >
            <div
              className={`w-12 h-12 rounded-full ${theme.successBg} border ${theme.successBorder} flex items-center justify-center mb-2`}
            >
              <CheckCircle size={22} className={theme.successIcon} />
            </div>
            <p className={`text-sm font-semibold ${theme.textPrimary}`}>
              Thanks for the feedback!
            </p>
            <p
              className={`text-xs ${theme.textMuted} max-w-56 leading-relaxed`}
            >
              We genuinely read every submission and use it to make things
              better.
            </p>
          </CardContent>

          <CardFooter
            className={`px-5 py-3 ${theme.bgMuted} border-t ${theme.border} flex justify-center`}
          >
            <Button
              variant="outline"
              onClick={handleClose}
              size="sm"
              className={`h-7 px-4 text-xs rounded-lg ${theme.borderInput} ${theme.textSecondary} ${theme.bgMutedHover}`}
            >
              Close
            </Button>
          </CardFooter>
        </Card>
      )}

      {/* Trigger Button */}
      <button
        onClick={state === "open" ? handleClose : handleOpen}
        className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium ${theme.accent} ${theme.accentText} ${theme.accentHover} shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200`}
      >
        <MessageSquare size={13} />
        Give Feedback
      </button>
    </div>
  );
}

export default App;
